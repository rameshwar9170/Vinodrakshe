# 🚩 [नेत्याचे नाव] – Official Website

> **Marathi-first, award-level political website for a grassroots leader from Kopargaon, Ahilyanagar.**

---

## 📋 Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + JSX |
| Routing | React Router v6 |
| Styling | Tailwind CSS |
| Animation | Framer Motion + Lenis Smooth Scroll |
| i18n | react-i18next (Marathi default + English) |
| SEO | react-helmet-async + JSON-LD |
| Forms | react-hook-form + zod |
| Backend | Node.js + Express |
| Database | SQLite (better-sqlite3) |
| Auth | JWT + bcrypt |

---

## 🚀 Quick Start

### 1. Frontend

```bash
# Install dependencies
npm install

# Start development server (with backend proxy to :4000)
npm run dev
```

> Opens at **http://localhost:5173**

### 2. Backend

```bash
cd server
npm install

# Copy env template and configure
copy .env.example .env
# Edit .env: set JWT_SECRET and ADMIN_PASSWORD_HASH

# Start server
npm start
# or for development with hot-reload:
npx nodemon index.js
```

> Server runs at **http://localhost:4000**

---

## 🔐 Admin Panel

- URL: `http://localhost:5173/admin`
- **Default password:** `admin123` ⚠️ **Change in production!**
- Generate a new password hash:
  ```bash
  node -e "const b=require('bcryptjs'); console.log(b.hashSync('YOUR_NEW_PASSWORD',10))"
  ```
- Paste the hash into `server/.env` as `ADMIN_PASSWORD_HASH`

---

## 📝 How to Edit Content

All content lives in **`/src/data/*.json`** — no code changes needed.

| File | Contents |
|---|---|
| `site.json` | Leader name, tagline, contact info, socials |
| `timeline.json` | Political journey timeline entries |
| `samajkarya.json` | Social work stories + impact stats |
| `news.json` | News articles |
| `gallery.json` | Gallery images |
| `events.json` | Upcoming events |
| `announcements.json` | Ticker announcements |
| `pillars.json` | 3 leadership pillars |

**To add a news article:**
```json
// src/data/news.json
{
  "id": 4,
  "slug": "my-news-article",
  "title": { "mr": "मराठी शीर्षक", "en": "English Title" },
  "date": "२०२५",
  "dateEn": "2025",
  "summary": { "mr": "सारांश...", "en": "Summary..." },
  "content": { "mr": "पूर्ण मजकूर...", "en": "Full content..." },
  "image": "/images/my-image.jpg",
  "category": { "mr": "राजकारण", "en": "Politics" },
  "featured": false
}
```

---

## 🖼️ Adding Images

Place images in **`/public/images/`** (WebP preferred for performance):

| Filename | Usage |
|---|---|
| `portrait.jpg` | Hero section background |
| `og-image.jpg` | WhatsApp/Facebook link preview (1200×630px) |
| `gallery-*.jpg` | Gallery photos |
| `news-*.jpg` | News article thumbnails |
| `story-*.jpg` | Social work story images |

---

## 🌐 Deploy

### Frontend (Vercel/Netlify)

**Vercel:**
1. Push to GitHub
2. Import project in Vercel → Framework: Vite
3. Build command: `npm run build`
4. Output dir: `dist`
5. Add rewrite rule: `/* → /index.html` (for SPA routing)

**Netlify:**
1. Create `public/_redirects`:
   ```
   /* /index.html 200
   ```
2. Deploy from GitHub

### Backend (Render)

1. Create new **Web Service** on [render.com](https://render.com)
2. Root Directory: `server`
3. Build command: `npm install`
4. Start command: `node index.js`
5. Add Environment Variables:
   - `JWT_SECRET` = (long random string)
   - `ADMIN_PASSWORD_HASH` = (bcrypt hash of your password)
   - `FRONTEND_URL` = (your Vercel/Netlify URL)
6. Set the backend URL in frontend's `vite.config.js` for production

### Railway (alternative)

```bash
railway init
railway up
```

---

## 🔗 Link Previews (WhatsApp/Facebook)

react-snap pre-renders key pages to static HTML so link previews work:

```bash
npm run build  # Also runs react-snap automatically
```

Pre-rendered pages: `/`, `/about`, `/samajkarya`, `/contact`, `/gallery`, `/news`

**Important:** Set correct URLs in `index.html` and `site.json` before build.

---

## 🌍 Language Toggle

- Default: **Marathi** (`mr`)
- Toggle: **English** (`en`)
- Translation files: `src/i18n/locales/mr/translation.json` and `en/translation.json`
- Content in JSON data files uses `{ "mr": "...", "en": "..." }` structure

---

## ♿ Accessibility

- Skip-to-content link (keyboard users)
- All interactive elements have `aria-label` or `aria-labelledby`
- Form errors announced with `role="alert"`
- Color contrast meets WCAG AA
- Images have descriptive `alt` text
- Landmark roles: `banner`, `main`, `navigation`, `contentinfo`

---

## 📊 Performance Targets

| Metric | Target |
|---|---|
| Lighthouse Performance | 95+ |
| Lighthouse Accessibility | 100 |
| Lighthouse SEO | 100 |
| LCP | < 2.5s |
| CLS | < 0.1 |

---

## 📁 Project Structure

```
vinodrakshe/
├── public/           ← Static files (images, manifest, robots.txt)
├── src/
│   ├── components/   ← Reusable UI components
│   ├── pages/        ← Route-level page components  
│   ├── data/         ← All content JSON files ← EDIT HERE
│   ├── i18n/         ← Translation files ← EDIT HERE
│   ├── hooks/        ← Custom React hooks
│   └── utils/        ← Helpers
└── server/           ← Express backend
    ├── routes/       ← API routes
    ├── middleware/   ← Auth + rate limiting
    └── db/           ← SQLite setup
```

---

## 🆘 Support

For issues, check `MISSING_DATA.md` for required placeholder values.
