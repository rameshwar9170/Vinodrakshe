import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'
import SectionTitle from '../components/ui/SectionTitle'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import samajData from '../data/samajkarya.json'
import siteData from '../data/site.json'

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
}
const cardAnim = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Samajkarya() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  return (
    <>
      <Helmet>
        <title>{`${t('nav.samajkarya')} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content={lang === 'mr' ? samajData.intro.mr.slice(0, 160) : samajData.intro.en.slice(0, 160)} />
        <link rel="canonical" href={`https://${siteData.domain}/samajkarya`} />
      </Helmet>

      <PageWrapper>
        {/* Hero */}
        <div className="bg-navy pt-28 pb-10 md:pb-12">
          <div className="section-container">
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">सामाजिक कार्य</span>
            <h1 className="font-serif text-display text-white font-bold mb-3">{t('sections.samajkarya')}</h1>
            <p className="text-white/60 max-w-2xl leading-relaxed text-sm sm:text-base">
              {lang === 'mr' ? samajData.intro.mr : samajData.intro.en}
            </p>
          </div>
        </div>

        {/* Stats */}
        <section className="py-8 bg-saffron/5 border-y border-saffron/10">
          <div className="section-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {samajData.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-saffron">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-text-muted text-xs mt-1">{lang === 'mr' ? stat.label.mr : stat.label.en}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stories grid */}
        <section className="py-10 md:py-12 bg-warm-white" aria-labelledby="stories-title">
          <div className="section-container">
            <SectionTitle
              id="stories-title"
              eyebrow="कहाण्या"
              title={t('samajkarya.stories_title')}
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8"
            >
              {samajData.stories.map(story => (
                <motion.article
                  key={story.id}
                  variants={cardAnim}
                  className="group bg-warm-cream rounded-2xl overflow-hidden border border-gold/15 hover-lift hover:border-saffron/30 hover:shadow-lg"
                >
                  {/* Category & condition badge */}
                  <div className="bg-gradient-to-br from-navy to-navy-mid p-6 relative">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">{story.category}</span>
                    <h2 className="font-serif text-xl font-bold text-white mt-2">{lang === 'mr' ? story.name : story.nameEn}</h2>
                    <p className="text-white/60 text-sm mt-1">
                      📍 {lang === 'mr' ? story.location : story.locationEn}
                      {story.age && ` · ${lang === 'mr' ? story.age : story.ageEn}`}
                    </p>
                    {/* Highlight badge */}
                    <div className="absolute top-4 right-4 bg-saffron/20 border border-saffron/40 rounded-lg px-3 py-1">
                      <p className="text-gold-light text-xs font-bold">{lang === 'mr' ? story.highlight : story.highlightEn}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-text-muted text-sm leading-relaxed mb-5">
                      {lang === 'mr' ? story.summary.mr : story.summary.en}
                    </p>
                    <Link
                      to={`/samajkarya/${story.slug}`}
                      className="text-saffron text-sm font-semibold hover:text-saffron-dark flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      {t('buttons.read_more')} <span>→</span>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <p className="text-text-muted text-xs text-center mt-12 italic">
              {t('samajkarya.consent_note')}
            </p>
            <p className="text-text-muted text-sm text-center mt-2 font-medium">
              {lang === 'mr' ? samajData.closing.mr : samajData.closing.en}
            </p>
          </div>
        </section>
      </PageWrapper>
    </>
  )
}
