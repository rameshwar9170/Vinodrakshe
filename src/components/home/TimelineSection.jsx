import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import timelineData from '../../data/timeline.json'
import SectionTitle from '../ui/SectionTitle'

export default function TimelineSection() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 80%', 'end 20%'] })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section className="py-12 md:py-14 bg-warm-white" ref={containerRef} aria-labelledby="timeline-title">
      <div className="section-container">
        <SectionTitle
          id="timeline-title"
          eyebrow="प्रवास"
          title={t('sections.timeline')}
          center
        />

        <div className="relative mt-8 max-w-3xl mx-auto">
          {/* Animated line track: left-aligned on mobile, centered on sm+ */}
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gold/20">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-saffron to-gold origin-top"
            />
          </div>

          {timelineData.map((item, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className={`relative flex items-center mb-4 md:mb-5 last:mb-0 pl-11 sm:pl-0 ${isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
              >
                {/* Card */}
                <div className={`w-full sm:w-5/12 ${isLeft ? 'sm:pr-6 sm:text-right' : 'sm:pl-6 sm:text-left'}`}>
                  <div className={`block sm:inline-block bg-warm-white border border-gold/20 rounded-xl p-3 sm:p-3.5 shadow-sm hover:shadow-md hover:border-saffron/30 transition-all group ${item.current ? 'border-saffron/50 bg-saffron/5' : ''}`}>
                    <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-1 ${item.current ? 'bg-saffron text-white' : 'bg-gold/20 text-gold-dark'}`}>
                      {lang === 'mr' ? item.year : item.yearEn}
                    </span>
                    <p className={`font-serif text-sm font-semibold leading-snug ${item.current ? 'text-saffron' : 'text-navy'}`}>
                      {lang === 'mr' ? item.title : item.titleEn}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="absolute left-4 sm:static -translate-x-1/2 sm:translate-x-0 sm:w-2/12 flex justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-4 border-white shadow-lg z-10 ${item.current ? 'bg-saffron animate-pulse-gold' : 'bg-gold'}`}
                  />
                </div>

                {/* Empty side (desktop only) */}
                <div className="hidden sm:block sm:w-5/12" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
