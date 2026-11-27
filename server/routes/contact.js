const express = require('express')
const router = express.Router()
const { getDb } = require('../db/database')

// POST /api/contact
router.post('/', (req, res) => {
  const { name, phone, email, issue_type, message, honeypot } = req.body

  // Honeypot check
  if (honeypot && honeypot.length > 0) {
    return res.status(200).json({ success: true }) // Silently discard
  }

  // Basic validation
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    const db = getDb()
    const stmt = db.prepare(`
      INSERT INTO contacts (name, phone, email, issue_type, message)
      VALUES (?, ?, ?, ?, ?)
    `)
    stmt.run(name, phone, email || null, issue_type || 'general', message)
    res.json({ success: true, message: 'Contact saved successfully' })
  } catch (err) {
    console.error('Contact save error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// GET /api/contact (admin use, protected elsewhere)
router.get('/', (req, res) => {
  try {
    const db = getDb()
    const rows = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all()
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

module.exports = router
