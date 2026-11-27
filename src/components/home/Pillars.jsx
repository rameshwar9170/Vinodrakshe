import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import pillarsData from '../../data/pillars.json'
import SectionTitle from '../ui/SectionTitle'

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}
const cardAnim = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Pillars() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  return (
    <section className="py-8 sm:py-12 md:py-14 bg-warm-cream" aria-label={t('sections.pillars')}>
      <div className="section-container">
        <SectionTitle
          eyebrow={lang === 'mr' ? 'नेतृत्व' : 'Leadership'}
          title={t('sections.pillars')}
          center
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mt-6 sm:mt-8"
        >
          {pillarsData.map((pillar) => (
            <motion.div
              key={pillar.id}
              variants={cardAnim}
              className="group bg-warm-white rounded-2xl p-4 sm:p-5 lg:p-6 shadow-sm border border-gold/15 hover-lift hover:border-saffron/30 hover:shadow-saffron/10 flex items-start gap-4 text-left sm:flex-col sm:items-center sm:text-center sm:gap-0"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-saffron/10 flex items-center justify-center text-2xl sm:text-3xl sm:mb-3 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-base sm:text-lg font-bold text-navy mb-1 sm:mb-2 group-hover:text-saffron transition-colors">
                  {lang === 'mr' ? pillar.title.mr : pillar.title.en}
                </h3>
                <div className="hidden sm:block gold-divider mx-auto mb-3" />
                <p className="text-text-muted text-xs sm:text-sm leading-relaxed">
                  {lang === 'mr' ? pillar.description.mr : pillar.description.en}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
