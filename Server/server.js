import express from 'express'
import cors from 'cors'
import { createServer } from 'http'
import { Server } from 'socket.io'
import { authMiddleware } from './middleware/auth.js'
import authRoutes      from './routes/auth.js'
import statsRoutes     from './routes/stats.js'
import donorRoutes     from './routes/donors.js'
import recipientRoutes from './routes/recipients.js'
import matchingRoutes  from './routes/matching.js'
import stemcellRoutes  from './routes/stemcells.js'
import organRoutes     from './routes/organs.js'
import shipmentRoutes  from './routes/shipments.js'
import blockchainRoutes from './routes/blockchain.js'

const app = express()
const httpServer = createServer(app)

const io = new Server(httpServer, {
  cors: { origin: ['http://localhost:3000', 'http://127.0.0.1:3000'], credentials: true }
})

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000'], credentials: true }))
app.use(express.json())

// Attach io to every request so routes can emit events
app.use((req, _res, next) => { req.app.set('io', io); next() })

// ── Routes ─────────────────────────────────────────────────────────────────────
app.use('/api/auth',       authRoutes)
app.use('/api/stats',      authMiddleware, statsRoutes)
app.use('/api/donors',     authMiddleware, donorRoutes)
app.use('/api/recipients', authMiddleware, recipientRoutes)
app.use('/api/matching',   authMiddleware, matchingRoutes)
app.use('/api/stemcells',  authMiddleware, stemcellRoutes)
app.use('/api/organs',     authMiddleware, organRoutes)
app.use('/api/shipments',  authMiddleware, shipmentRoutes)
app.use('/api/blockchain', authMiddleware, blockchainRoutes)

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString(), service: 'OrganChain API v1.0' }))

// ── Socket.io ──────────────────────────────────────────────────────────────────
const connectedUsers = new Map()

io.on('connection', (socket) => {
  console.log(`[Socket] Client connected: ${socket.id}`)

  socket.on('user:identify', (data) => {
    connectedUsers.set(socket.id, data)
    io.emit('users:online', Array.from(connectedUsers.values()))
    console.log(`[Socket] User identified: ${data.name}`)
  })

  socket.on('disconnect', () => {
    connectedUsers.delete(socket.id)
    io.emit('users:online', Array.from(connectedUsers.values()))
    console.log(`[Socket] Client disconnected: ${socket.id}`)
  })

  // Ping/pong for latency
  socket.on('ping', () => socket.emit('pong', { ts: Date.now() }))
})

// ── Start ──────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001
httpServer.listen(PORT, () => {
  console.log(`\n╔════════════════════════════════════════╗`)
  console.log(`║   OrganChain API Server                ║`)
  console.log(`║   Running on http://localhost:${PORT}     ║`)
  console.log(`║   Socket.IO enabled                    ║`)
  console.log(`╚════════════════════════════════════════╝\n`)
})
