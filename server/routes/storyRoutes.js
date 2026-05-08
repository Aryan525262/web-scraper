import express from 'express'
import {
  getStories,
  getStoryById,
  toggleBookmark,
} from '../controllers/storyController.js'
import { authMiddleware, optionalAuth } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', optionalAuth, getStories)
router.get('/:id', optionalAuth, getStoryById)
router.post('/:id/bookmark', authMiddleware, toggleBookmark)

export default router
