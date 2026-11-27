import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import samajData from '../../data/samajkarya.json'
import SectionTitle from '../ui/SectionTitle'
import LazyImage from '../ui/LazyImage'

export default function SamajkaryaSlider() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [current, setCurrent] = useState(0)
  const stories = samajData.stories.slice(0, 5)
  const timerRef = useRef(null)

  const next = () => setCurrent(c => (c + 1) % stories.length)
  const prev = () => setCurrent(c => (c - 1 + stories.length) % stories.length)

  useEffect(() => {
    timerRef.current = setInterval(next, 5000)
    return () => clearInterval(timerRef.current)
  }, [stories.length])

  const story = stories[current]

  return (
    <section className="py-12 md:py-14 bg-warm-cream overflow-hidden" aria-labelledby="samajkarya-slider-title">
      <div className="section-container">
        <SectionTitle
          id="samajkarya-slider-title"
          eyebrow="समाजकार्य"
          title={t('sections.samajkarya')}
          subtitle={lang === 'mr' ? samajData.intro.mr : samajData.intro.en}
          center
        />

        <div className="mt-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="bg-warm-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div className="grid md:grid-cols-2">
                <div className="relative min-h-[220px] md:min-h-[300px] bg-navy/10">
                  <LazyImage
                    src={story.image}
                    alt={lang === 'mr' ? story.name : story.nameEn}
                    width={600}
                    height={400}
                    className="absolute inset-0 h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent flex flex-col justify-end text-white p-6">
                    <p className="font-serif text-xl font-bold">{lang === 'mr' ? story.name : story.nameEn}</p>
                    <p className="text-gold-light text-xs mt-1">{lang === 'mr' ? story.location : story.locationEn}</p>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-saffron mb-2">
                    {story.category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy mb-1.5">
                    {lang === 'mr' ? story.name : story.nameEn}
                  </h3>
                  {story.age && (
                    <p className="text-text-muted text-sm mb-3">
                      📍 {lang === 'mr' ? story.location : story.locationEn}
                      {' · '}
                      {lang === 'mr' ? story.age : story.ageEn}
                    </p>
                  )}
                  <div className="gold-divider mb-3" />
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-5">
                    {lang === 'mr' ? story.summary.mr : story.summary.en}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex-1 min-w-[140px] bg-saffron/10 border border-saffron/20 rounded-xl p-3 text-center">
                      <p className="font-serif text-sm font-bold text-saffron">
                        {lang === 'mr' ? story.highlight : story.highlightEn}
                      </p>
                    </div>
                    <Link
                      to={`/samajkarya/${story.slug}`}
                      className="btn-outline text-sm shrink-0"
                    >
                      {t('buttons.read_more')}
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} aria-label="Previous"
              className="w-10 h-10 rounded-full border border-gold/30 text-gold hover:bg-saffron hover:text-white hover:border-saffron transition-colors">
              ‹
            </button>
            <div className="flex gap-2">
              {stories.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Story ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-saffron w-6' : 'bg-gold/40'}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next"
              className="w-10 h-10 rounded-full border border-gold/30 text-gold hover:bg-saffron hover:text-white hover:border-saffron transition-colors">
              ›
            </button>
          </div>

          <div className="text-center mt-5">
            <Link to="/samajkarya" className="btn-primary">
              {t('buttons.view_all')} {lang === 'mr' ? 'कहाण्या' : 'Stories'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
