import { Router } from 'express'
import { blockchain } from '../data/store.js'

const router = Router()

router.get('/', (req, res) => {
  const { page = 1, limit = 20 } = req.query
  const chain = blockchain.getChain()
  const total = chain.length
  const start = Math.max(0, total - page * limit)
  const end = total - (page - 1) * limit
  const blocks = chain.slice(start, end).reverse()
  res.json({ blocks, total, page: Number(page), pages: Math.ceil(total / limit), isValid: blockchain.isChainValid() })
})

router.get('/validate', (req, res) => {
  res.json({ isValid: blockchain.isChainValid(), height: blockchain.getChain().length })
})

router.post('/mine', (req, res) => {
  const { data } = req.body
  if (!data) return res.status(400).json({ error: 'data required' })
  const block = blockchain.addBlock({ ...data, minedBy: req.user.name || req.user.username, clientTimestamp: new Date().toISOString() })
  req.app.get('io').emit('block:mined', { block, minedBy: req.user.name || req.user.username })
  res.status(201).json(block)
})

export default router
