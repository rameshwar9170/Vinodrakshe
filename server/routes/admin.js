const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const router = express.Router()
const { getDb } = require('../db/database')
const auth = require('../middleware/auth')

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret_in_production'
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || bcrypt.hashSync('admin123', 10) // change in production!

// POST /api/admin/login
router.post('/login', async (req, res) => {
  const { password } = req.body
  if (!password) return res.status(400).json({ error: 'Password required' })

  const valid = await bcrypt.compare(password, ADMIN_PASSWORD_HASH)
  if (!valid) return res.status(401).json({ error: 'Invalid password' })

  const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '8h' })
  res.json({ token })
})

// ─── Generic CRUD factory ────────────────────────────────────────────────────
function crudRouter(table, insertFields) {
  const r = express.Router()

  r.get('/', auth, (req, res) => {
    try {
      const rows = getDb().prepare(`SELECT * FROM ${table} ORDER BY created_at DESC`).all()
      res.json(rows)
    } catch (e) { res.status(500).json({ error: e.message }) }
  })

  r.post('/', auth, (req, res) => {
    try {
      const values = insertFields.map(f => req.body[f] ?? null)
      const cols = insertFields.join(', ')
      const placeholders = insertFields.map(() => '?').join(', ')
      const { lastInsertRowid } = getDb().prepare(`INSERT INTO ${table} (${cols}) VALUES (${placeholders})`).run(...values)
      res.json({ id: lastInsertRowid, success: true })
    } catch (e) { res.status(500).json({ error: e.message }) }
  })

  r.put('/:id', auth, (req, res) => {
    try {
      const sets = insertFields.map(f => `${f} = ?`).join(', ')
      const values = [...insertFields.map(f => req.body[f] ?? null), req.params.id]
      getDb().prepare(`UPDATE ${table} SET ${sets} WHERE id = ?`).run(...values)
      res.json({ success: true })
    } catch (e) { res.status(500).json({ error: e.message }) }
  })

  r.delete('/:id', auth, (req, res) => {
    try {
      getDb().prepare(`DELETE FROM ${table} WHERE id = ?`).run(req.params.id)
      res.json({ success: true })
    } catch (e) { res.status(500).json({ error: e.message }) }
  })

  return r
}

// ─── CRUD endpoints ───────────────────────────────────────────────────────────
router.use('/news', crudRouter('news', [
  'title_mr', 'title_en', 'summary_mr', 'summary_en',
  'content_mr', 'content_en', 'date', 'date_en',
  'category_mr', 'category_en', 'slug', 'image', 'featured'
]))

router.use('/gallery', crudRouter('gallery', [
  'src', 'alt_mr', 'alt_en', 'category', 'width', 'height'
]))

router.use('/events', crudRouter('events', [
  'title_mr', 'title_en', 'date', 'date_en', 'time_mr', 'time_en',
  'venue_mr', 'venue_en', 'description_mr', 'description_en',
  'category_mr', 'category_en', 'image'
]))

// Admin: view all form submissions
router.get('/submissions/contacts', auth, (req, res) => {
  try { res.json(getDb().prepare('SELECT * FROM contacts ORDER BY created_at DESC').all()) }
  catch (e) { res.status(500).json({ error: e.message }) }
})
router.get('/submissions/maddat', auth, (req, res) => {
  try { res.json(getDb().prepare('SELECT * FROM maddat ORDER BY created_at DESC').all()) }
  catch (e) { res.status(500).json({ error: e.message }) }
})
router.get('/submissions/volunteers', auth, (req, res) => {
  try { res.json(getDb().prepare('SELECT * FROM volunteers ORDER BY created_at DESC').all()) }
  catch (e) { res.status(500).json({ error: e.message }) }
})

module.exports = router
