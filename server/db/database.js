const Database = require('better-sqlite3')
const path = require('path')

const DB_PATH =
  process.env.DB_PATH ||
  (process.env.VERCEL ? '/tmp/data.db' : path.join(__dirname, '..', 'data.db'))
let db

function getDb() {
  if (!db) db = new Database(DB_PATH)
  return db
}

function initDb() {
  const db = getDb()
  db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      issue_type TEXT,
      message TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS maddat (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      village TEXT NOT NULL,
      issue_type TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS volunteers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      area TEXT NOT NULL,
      skills TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS news (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      summary_mr TEXT,
      summary_en TEXT,
      content_mr TEXT,
      content_en TEXT,
      date TEXT,
      date_en TEXT,
      category_mr TEXT,
      category_en TEXT,
      slug TEXT UNIQUE,
      image TEXT,
      featured INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      src TEXT NOT NULL,
      alt_mr TEXT,
      alt_en TEXT,
      category TEXT,
      width INTEGER DEFAULT 800,
      height INTEGER DEFAULT 600,
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      date TEXT,
      date_en TEXT,
      time_mr TEXT,
      time_en TEXT,
      venue_mr TEXT,
      venue_en TEXT,
      description_mr TEXT,
      description_en TEXT,
      category_mr TEXT,
      category_en TEXT,
      image TEXT,
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );
  `)
  console.log('✅ Database initialized')
}

module.exports = { getDb, initDb }
