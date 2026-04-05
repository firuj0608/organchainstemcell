import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { USERS } from '../data/store.js'
import { JWT_SECRET, authMiddleware } from '../middleware/auth.js'

const router = Router()

router.post('/login', (req, res) => {
  const { username, password } = req.body
  if (!username || !password)
    return res.status(400).json({ error: 'Username and password required' })

  const user = USERS.find(u => u.username === username && u.password === password)
  if (!user)
    return res.status(401).json({ error: 'Invalid credentials' })

  const { password: _, ...safeUser } = user
  const token = jwt.sign({ userId: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '24h' })

  req.app.get('io').emit('user:login', { name: safeUser.name, role: safeUser.role, time: new Date().toISOString() })
  res.json({ token, user: safeUser })
})

router.get('/me', authMiddleware, (req, res) => {
  const user = USERS.find(u => u.id === req.user.userId)
  if (!user) return res.status(404).json({ error: 'User not found' })
  const { password: _, ...safeUser } = user
  res.json(safeUser)
})

router.post('/logout', authMiddleware, (req, res) => {
  req.app.get('io').emit('user:logout', { username: req.user.username, time: new Date().toISOString() })
  res.json({ message: 'Logged out successfully' })
})

export default router
