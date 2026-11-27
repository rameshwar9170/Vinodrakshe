const express = require('express')
const router = express.Router()
const { getDb } = require('../db/database')

router.post('/', (req, res) => {
  const { name, phone, email, area, skills, honeypot } = req.body
  if (honeypot && honeypot.length > 0) return res.status(200).json({ success: true })
  if (!name || !phone || !area || !skills) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  try {
    const db = getDb()
    db.prepare('INSERT INTO volunteers (name, phone, email, area, skills) VALUES (?, ?, ?, ?, ?)')
      .run(name, phone, email || null, area, skills)
    res.json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

module.exports = router
