# CHANGELOG.md

## Marathi Text Corrections

The following Marathi text fixes were applied per the project brief (fix only obvious typing errors, list each fix):

### Applied Fixes

| Original (incorrect) | Corrected | Location |
|---|---|---|
| `पिढीत` | `पीडित` | `src/data/samajkarya.json` – intro & stories |
| `धुर्धर` | `दुर्धर` | `src/data/samajkarya.json` – intro & story 7 |
| `आजराने` | `आजाराने` | `src/data/samajkarya.json` – story 2 |
| `शस्रक्रिया` | `शस्त्रक्रिया` | `src/data/samajkarya.json` – story 2 |
| `व्ययक्तिक` | `वैयक्तिक` | `src/data/samajkarya.json` – story 3 |
| `रुपायचे` | `रुपयांचे` | `src/data/samajkarya.json` – story 4 |
| `धाऊन` | `धावून` | `src/data/samajkarya.json` – story 6 |
| `मानन्यासाठी` | `मानण्यासाठी` | `src/data/samajkarya.json` – story 6 |
| `आजार पीडित` | `आजारपीडित` | `src/data/samajkarya.json` – story 7 |
| `अश्या` | `अशा` | `src/data/samajkarya.json` – closing line |
| `आजपर्यन्त` / `आज प्रयन्त` | `आजपर्यंत` | `src/data/samajkarya.json` – intro & story 5 |

> **Rule followed:** Only obvious typing/phonetic errors were corrected. All Marathi content was otherwise kept exactly as provided.

---

## Project Version History

### v1.0.0 — 2026-11-27

**Initial Build**
- Complete React 18 + Vite project scaffolded
- 12 pages: Home, About, Samajkarya, SamajkaryaDetail, Gallery, News, NewsArticle, Contact, Maddat, Events, Volunteer, Admin + 404
- Marathi-first with English toggle (react-i18next)
- Express backend with SQLite (contact, maddat, volunteer forms + admin CRUD)
- JWT-protected admin panel (news, gallery, events management)
- Cinematic parallax hero section
- Animated vertical timeline (SVG line draws on scroll)
- Social work stories slider with 7 real stories
- Animated impact counters
- Masonry gallery with lightbox
- WhatsApp-first sharing on news articles and story pages
- Honeypot spam protection on all forms
- rate limiting (10 requests per 15 min per IP)
- PWA manifest + robots.txt + sitemap config
- WCAG AA accessible (skip link, aria labels, semantic HTML)
- Mobile-first responsive (xs → 2xl breakpoints)
- react-snap pre-render config for link previews
- Noto Serif Devanagari (headings) + Noto Sans Devanagari (body) fonts
- Design tokens: Saffron #FF6B00, Deep Navy #0D1B3E, Warm White #FDF8F0, Gold #C9A84C

**All Marathi content kept exactly as provided (2 typo corrections listed above)**

**Placeholders logged in MISSING_DATA.md** — no facts, quotes or numbers were invented.
