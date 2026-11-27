import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import announcements from '../../data/announcements.json'

export default function Ticker() {
  const { i18n } = useTranslation()
  const lang = i18n.language
  const items = announcements.map(a => typeof a === 'object' ? a[lang] || a.mr : a)

  return (
    <div
      className="fixed top-16 md:top-20 left-0 right-0 bg-navy/95 backdrop-blur-sm text-white/90 text-xs sm:text-sm py-1.5 overflow-hidden z-40 border-b border-gold/20"
      role="marquee"
      aria-label="Announcements"
    >
      <div className="flex items-center gap-6 animate-ticker whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="shrink-0 px-4 border-r border-white/20 last:border-0">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
