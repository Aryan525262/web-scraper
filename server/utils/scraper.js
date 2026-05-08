import axios from 'axios'
import { load } from 'cheerio'
import Story from '../models/Story.js'

const parseNumber = (value) => {
  const number = Number(value.replace(/\D/g, ''))
  return Number.isNaN(number) ? 0 : number
}

export const scrapeTopStories = async () => {
  const response = await axios.get('https://news.ycombinator.com/')
  const $ = load(response.data)
  const stories = []

  $('tr.athing').slice(0, 10).each((index, element) => {
    const titleElement = $(element).find('.titleline a')
    const title = titleElement.text().trim()
    const url = titleElement.attr('href') || ''

    const subtext = $(element).next().find('.subtext')
    const pointsText = subtext.find('.score').text() || '0 points'
    const author = subtext.find('.hnuser').text() || 'Unknown'
    const postedAt = subtext.find('.age').text() || 'Unknown'

    stories.push({
      title,
      url,
      points: parseNumber(pointsText),
      author,
      postedAt,
    })
  })

  for (const story of stories) {
    await Story.findOneAndUpdate(
      { url: story.url },
      { $set: story },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )
  }

  console.log(`Scraped ${stories.length} stories from Hacker News`)
}
