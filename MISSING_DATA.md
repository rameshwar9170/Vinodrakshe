# 🔴 MISSING DATA — Fill Before Launch

> Generated automatically. Replace all items below in `/src/data/site.json` and `index.html`.

---

## ❌ Required (Site Won't Work Without These)

| Field | File | Placeholder | Action Required |
|---|---|---|---|
| Leader's full name (Marathi) | `src/data/site.json` | `[नेत्याचे नाव]` | Fill `name` field |
| Leader's full name (English) | `src/data/site.json` | `[LEADER_NAME_EN]` | Fill `nameEn` field |
| Tagline | `src/data/site.json` | Using Option A: "जनतेचा आवाज, विकासाची वाट" | Confirm or change |
| Phone / WhatsApp | `src/data/site.json` | `[PHONE_PLACEHOLDER]` | Fill `phone` and `whatsapp` |
| Email | `src/data/site.json` | `[EMAIL_PLACEHOLDER]` | Fill `email` |
| Office address (Marathi) | `src/data/site.json` | Using `कोपरगाव, अहिल्यानगर, महाराष्ट्र ४२३५०१` | Confirm or add full address |

---

## 🔗 Social Media

| Platform | File | Placeholder |
|---|---|---|
| Facebook URL | `src/data/site.json` → `socials.facebook` | `[FB_URL]` |
| Instagram URL | `src/data/site.json` → `socials.instagram` | `[IG_URL]` |
| X (Twitter) URL | `src/data/site.json` → `socials.x` | `[X_URL]` |
| YouTube URL | `src/data/site.json` → `socials.youtube` | `[YT_URL]` |

---

## 🖼️ Photos Required

Place in `/public/images/` (WebP preferred):

| Filename | Description | Size Recommended |
|---|---|---|
| `portrait.jpg` | Leader portrait (hero background) | 1920×1080 |
| `og-image.jpg` | Link preview image (WhatsApp/FB) | 1200×630 exactly |
| `gallery-placeholder-1.jpg` through `6.jpg` | Gallery photos | 800×600 or similar |
| `news-placeholder.jpg` | News thumbnail fallback | 600×400 |
| `event-placeholder.jpg` | Event thumbnail | 600×400 |
| `story-placeholder.jpg` | Story card thumbnail | 600×400 |
| `/icons/icon-192.png` | PWA icon | 192×192 |
| `/icons/icon-512.png` | PWA icon | 512×512 |
| `/apple-touch-icon.png` | iOS home screen icon | 180×180 |

---

## 🗺️ Map

| Item | Location | Action |
|---|---|---|
| Google Maps embed | `src/pages/Contact.jsx` | Replace `[MAP_PLACEHOLDER]` with `<iframe>` embed from Google Maps |

---

## 🌐 Domain / URLs

| Item | File | Placeholder |
|---|---|---|
| Website domain | `index.html` | `[DOMAIN].in` |
| Website domain | `src/data/site.json` | `[DOMAIN].in` |
| Website domain | `vite.config.js` | `[DOMAIN].in` |
| Website domain | `public/robots.txt` | `[DOMAIN].in` |
| Canonical URLs | `index.html` og:url tags | `[DOMAIN].in` |

---

## ✅ Optional Enhancements (Nice to Have)

- Google Analytics 4 Measurement ID → add to `index.html`
- WhatsApp Business API key (for future automation)
- Facebook Page ID for social wall
- Actual samajkarya story photos (with individuals' consent)
- More news articles
- Full office address with landmark

---

## 📌 Changelog of Marathi Text Fixes

See `CHANGELOG.md` for all Marathi corrections applied.
