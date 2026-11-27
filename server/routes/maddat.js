const express = require('express')
const router = express.Router()
const { getDb } = require('../db/database')

router.post('/', (req, res) => {
  const { name, phone, village, issue_type, message, honeypot } = req.body
  if (honeypot && honeypot.length > 0) return res.status(200).json({ success: true })
  if (!name || !phone || !village || !issue_type || !message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  try {
    const db = getDb()
    db.prepare('INSERT INTO maddat (name, phone, village, issue_type, message) VALUES (?, ?, ?, ?, ?)')
      .run(name, phone, village, issue_type, message)
    res.json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

module.exports = router
