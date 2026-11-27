require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const { initDb } = require('./db/database')
const contactRouter = require('./routes/contact')
const maddatRouter = require('./routes/maddat')
const volunteerRouter = require('./routes/volunteer')
const adminRouter = require('./routes/admin')
const rateLimiter = require('./middleware/rateLimiter')

const app = express()
const PORT = process.env.PORT || 4000

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || true,
  credentials: true,
}))
app.use(express.json({ limit: '5mb' }))
app.use(express.urlencoded({ extended: true }))

// Rate limiting for public form endpoints
app.use('/api/contact', rateLimiter)
app.use('/api/maddat', rateLimiter)
app.use('/api/volunteer', rateLimiter)

// Routes
app.use('/api/contact', contactRouter)
app.use('/api/maddat', maddatRouter)
app.use('/api/volunteer', volunteerRouter)
app.use('/api/admin', adminRouter)

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', time: new Date().toISOString() }))

// 404
app.use('/api/*', (req, res) => res.status(404).json({ error: 'Not found' }))

// Init DB
initDb()

// Start local server only when executed directly (Vercel imports `app`)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`)
  })
}

module.exports = app
