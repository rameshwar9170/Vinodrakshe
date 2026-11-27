import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import axios from 'axios'

const TOKEN_KEY = 'admin_token'

function getToken() { return localStorage.getItem(TOKEN_KEY) }
function setToken(t) { localStorage.setItem(TOKEN_KEY, t) }
function clearToken() { localStorage.removeItem(TOKEN_KEY) }

// Axios interceptor
axios.interceptors.request.use(config => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ─── Login Screen ────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const { t } = useTranslation()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await axios.post('/api/admin/login', { password })
      setToken(data.token)
      onLogin()
    } catch {
      setError('पासवर्ड चुकीचा आहे / Wrong password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-warm-white rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-saffron flex items-center justify-center text-white text-2xl font-serif font-bold mx-auto mb-4">A</div>
          <h1 className="font-serif text-2xl font-bold text-navy">Admin Login</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">{t('admin.password')}</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gold/20 rounded-xl bg-warm-cream focus:outline-none focus:ring-2 focus:ring-saffron/40 text-sm"
              autoComplete="current-password"
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full btn-primary justify-center py-3 disabled:opacity-60">
            {loading ? 'Logging in…' : t('admin.login')}
          </button>
        </form>
      </div>
    </div>
  )
}

// ─── Generic CRUD Table ───────────────────────────────────────────────────────
function CRUDTable({ title, endpoint, fields }) {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({})
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const { t } = useTranslation()

  const load = async () => {
    try {
      const { data } = await axios.get(`/api/admin/${endpoint}`)
      setItems(data)
    } catch {}
    setLoading(false)
  }

  useEffect(() => { load() }, [endpoint])

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await axios.put(`/api/admin/${endpoint}/${editing}`, form)
      } else {
        await axios.post(`/api/admin/${endpoint}`, form)
      }
      setForm({})
      setEditing(null)
      load()
    } catch (err) {
      alert('Error saving')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return
    try {
      await axios.delete(`/api/admin/${endpoint}/${id}`)
      load()
    } catch {}
  }

  const handleEdit = (item) => {
    setEditing(item.id)
    setForm(item)
  }

  if (loading) return <div className="p-8 text-center text-text-muted">Loading…</div>

  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-navy mb-6">{title}</h2>

      {/* Form */}
      <form onSubmit={handleSave} className="bg-warm-cream rounded-2xl p-6 mb-8 space-y-4 border border-gold/20">
        <h3 className="font-semibold text-navy">{editing ? t('admin.edit') : t('admin.add')}</h3>
        {fields.map(f => (
          <div key={f.key}>
            <label className="block text-xs font-medium text-navy mb-1">{f.label}</label>
            {f.type === 'textarea' ? (
              <textarea
                value={form[f.key] || ''}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gold/20 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
              />
            ) : (
              <input
                type={f.type || 'text'}
                value={form[f.key] || ''}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                className="w-full px-3 py-2 border border-gold/20 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
              />
            )}
          </div>
        ))}
        <div className="flex gap-3">
          <button type="submit" className="btn-primary text-sm py-2 px-4">{t('admin.save')}</button>
          {editing && (
            <button type="button" onClick={() => { setEditing(null); setForm({}) }}
              className="text-sm py-2 px-4 border border-gold/30 text-text-muted rounded-lg hover:bg-warm-cream">
              {t('admin.cancel')}
            </button>
          )}
        </div>
      </form>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-gold/20">
        <table className="w-full text-sm">
          <thead className="bg-warm-cream border-b border-gold/20">
            <tr>
              {fields.slice(0, 3).map(f => (
                <th key={f.key} className="px-4 py-3 text-left font-semibold text-navy">{f.label}</th>
              ))}
              <th className="px-4 py-3 text-right font-semibold text-navy">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold/10">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-warm-cream/50">
                {fields.slice(0, 3).map(f => (
                  <td key={f.key} className="px-4 py-3 text-text-muted truncate max-w-xs">
                    {String(item[f.key] || '').slice(0, 60)}
                  </td>
                ))}
                <td className="px-4 py-3 text-right">
                  <div className="flex gap-2 justify-end">
                    <button onClick={() => handleEdit(item)}
                      className="text-xs px-3 py-1.5 bg-navy/10 text-navy rounded-lg hover:bg-navy hover:text-white transition-colors">
                      {t('admin.edit')}
                    </button>
                    <button onClick={() => handleDelete(item.id)}
                      className="text-xs px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-colors">
                      {t('admin.delete')}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-text-muted">No items yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ onLogout }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('news')

  const tabs = [
    { key: 'news', label: t('admin.news') },
    { key: 'gallery', label: t('admin.gallery') },
    { key: 'events', label: t('admin.events') },
  ]

  const newsFields = [
    { key: 'title_mr', label: 'Title (Marathi)', type: 'text' },
    { key: 'title_en', label: 'Title (English)', type: 'text' },
    { key: 'summary_mr', label: 'Summary (Marathi)', type: 'textarea' },
    { key: 'date', label: 'Date', type: 'text' },
    { key: 'category_mr', label: 'Category (Marathi)', type: 'text' },
  ]
  const galleryFields = [
    { key: 'src', label: 'Image Path', type: 'text' },
    { key: 'alt_mr', label: 'Alt Text (Marathi)', type: 'text' },
    { key: 'category', label: 'Category', type: 'text' },
  ]
  const eventsFields = [
    { key: 'title_mr', label: 'Title (Marathi)', type: 'text' },
    { key: 'date', label: 'Date', type: 'text' },
    { key: 'venue_mr', label: 'Venue (Marathi)', type: 'text' },
    { key: 'description_mr', label: 'Description (Marathi)', type: 'textarea' },
  ]

  const handleLogout = () => { clearToken(); onLogout() }

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Admin Navbar */}
      <nav className="bg-navy text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-saffron flex items-center justify-center text-sm font-bold">A</div>
          <span className="font-serif font-bold">Admin Panel</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-white/60 text-sm hover:text-white">← Visit Site</Link>
          <button onClick={handleLogout} className="text-sm text-white/60 hover:text-saffron">{t('admin.logout')}</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gold/20 pb-4">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              aria-pressed={activeTab === tab.key}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.key ? 'bg-saffron text-white shadow-md' : 'text-text-muted hover:bg-warm-cream'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'news' && <CRUDTable title={t('admin.news')} endpoint="news" fields={newsFields} />}
        {activeTab === 'gallery' && <CRUDTable title={t('admin.gallery')} endpoint="gallery" fields={galleryFields} />}
        {activeTab === 'events' && <CRUDTable title={t('admin.events')} endpoint="events" fields={eventsFields} />}
      </div>
    </div>
  )
}

// ─── Admin root ───────────────────────────────────────────────────────────────
export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(!!getToken())

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />
  return (
    <>
      <Helmet><title>Admin | Dashboard</title><meta name="robots" content="noindex,nofollow" /></Helmet>
      <Dashboard onLogout={() => setLoggedIn(false)} />
    </>
  )
}
