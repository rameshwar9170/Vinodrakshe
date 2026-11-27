import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import AnimatedCounter from '../ui/AnimatedCounter'
import siteData from '../../data/site.json'
import samajData from '../../data/samajkarya.json'

export default function StatsSection() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const stats = samajData.stats

  return (
    <section className="py-12 md:py-14 bg-navy relative overflow-hidden" aria-label="Impact Statistics">
      {/* BG decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-saffron blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* About teaser */}
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">परिचय</span>
            <h2 className="font-serif text-section text-white font-bold mb-3">
              {t('sections.about')}
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-saffron to-gold rounded-full mb-4" />
            <p className="text-white/70 leading-relaxed mb-5 text-sm sm:text-base">
              {lang === 'mr' ? siteData.bio.mr : siteData.bio.en}
            </p>
            <Link to="/about" className="btn-outline text-sm">
              {t('buttons.read_more')}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-navy-mid rounded-2xl p-6 border border-white/10">
              <p className="font-serif text-lg text-gold-light italic mb-3">
                &ldquo;{lang === 'mr' ? siteData.vision.mr : siteData.vision.en}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-saffron flex items-center justify-center text-white font-bold">
                  {siteData.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{lang === 'mr' ? siteData.name : siteData.nameEn}</p>
                  <p className="text-white/50 text-xs">{lang === 'mr' ? 'दृष्टी' : 'Vision'}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-5 text-center hover:bg-white/10 transition-colors"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-saffron mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white/60 text-xs sm:text-sm leading-tight">
                {lang === 'mr' ? stat.label.mr : stat.label.en}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
