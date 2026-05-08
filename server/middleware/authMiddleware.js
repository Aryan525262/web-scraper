import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const getTokenFromHeader = (req) => {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  return header.split(' ')[1]
}

export const authMiddleware = async (req, res, next) => {
  const token = getTokenFromHeader(req)

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(401).json({ message: 'Invalid token' })
    }

    req.user = user
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

export const optionalAuth = async (req, res, next) => {
  const token = getTokenFromHeader(req)
  if (!token) {
    return next()
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)
    if (user) {
      req.user = user
    }
  } catch {
    // ignore invalid token for optional auth
  }

  next()
}
