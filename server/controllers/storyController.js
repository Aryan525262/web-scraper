import Story from '../models/Story.js'
import User from '../models/User.js'

export const getStories = async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.max(1, Number(req.query.limit) || 10)
  const skip = (page - 1) * limit

  const [stories, total] = await Promise.all([
    Story.find().sort({ points: -1 }).skip(skip).limit(limit),
    Story.countDocuments(),
  ])

  const bookmarkedIds = new Set(
    req.user?.bookmarks.map((bookmark) => bookmark.toString()) ?? []
  )

  const payload = stories.map((story) => ({
    ...story.toObject(),
    bookmarked: bookmarkedIds.has(story._id.toString()),
  }))

  res.json({
    page,
    limit,
    total,
    stories: payload,
  })
}

export const getStoryById = async (req, res) => {
  const story = await Story.findById(req.params.id)
  if (!story) {
    return res.status(404).json({ message: 'Story not found' })
  }

  const bookmarked = req.user
    ? req.user.bookmarks.some(
        (bookmarkId) => bookmarkId.toString() === story._id.toString()
      )
    : false

  res.json({
    ...story.toObject(),
    bookmarked,
  })
}

export const toggleBookmark = async (req, res) => {
  const story = await Story.findById(req.params.id)
  if (!story) {
    return res.status(404).json({ message: 'Story not found' })
  }

  const user = await User.findById(req.user._id)
  const storyId = story._id.toString()
  const existingIndex = user.bookmarks.findIndex(
    (bookmark) => bookmark.toString() === storyId
  )

  if (existingIndex === -1) {
    user.bookmarks.push(story._id)
  } else {
    user.bookmarks.splice(existingIndex, 1)
  }

  await user.save()

  res.json({ bookmarked: existingIndex === -1 })
}
