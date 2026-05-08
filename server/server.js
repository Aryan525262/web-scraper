import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import storyRoutes from './routes/storyRoutes.js'
import { scrapeTopStories } from './utils/scraper.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
)
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/stories', storyRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/scrape', async (req, res) => {
  try {
    await scrapeTopStories()
    res.json({ message: 'Scrape completed' })
  } catch (error) {
    console.error('Scrape failed', error)
    res.status(500).json({ message: 'Scrape failed' })
  }
})

const startServer = async () => {
  try {
    await connectDB(process.env.MONGO_URI)
    await scrapeTopStories()
    app.listen(PORT, () => {
      console.log(`Server started on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server', error)
    process.exit(1)
  }
}

startServer()
