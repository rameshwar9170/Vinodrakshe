import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'
import SectionTitle from '../components/ui/SectionTitle'
import eventsData from '../data/events.json'
import siteData from '../data/site.json'

export default function Events() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  return (
    <>
      <Helmet>
        <title>{`${t('sections.events')} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content="आगामी कार्यक्रम – कोपरगाव, अहिल्यानगर" />
      </Helmet>

      <PageWrapper>
        <div className="bg-navy pt-28 pb-10">
          <div className="section-container">
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">कार्यक्रम</span>
            <h1 className="font-serif text-display text-white font-bold">{t('sections.events')}</h1>
          </div>
        </div>

        <section className="py-10 md:py-12 bg-warm-white">
          <div className="section-container">
            <SectionTitle eyebrow="आगामी" title={t('sections.events')} />

            <div className="mt-6 space-y-4">
              {eventsData.map((event, i) => (
                <motion.article
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col sm:flex-row gap-6 p-6 bg-warm-cream rounded-2xl border border-gold/15 hover-lift hover:border-saffron/30"
                >
                  {/* Date block */}
                  <div className="shrink-0 w-full sm:w-24 py-2 sm:py-0 sm:h-20 rounded-xl bg-saffron/10 border border-saffron/30 flex sm:flex-col items-center justify-center gap-2 sm:gap-0 text-center px-3">
                    <span className="text-saffron font-bold text-2xl font-serif">{lang === 'mr' ? event.date.split('-')[2] : event.date.split('-')[2]}</span>
                    <span className="text-saffron text-xs font-semibold">{lang === 'mr' ? event.date : event.dateEn}</span>
                  </div>

                  <div className="flex-1">
                    <span className="inline-block text-xs font-semibold uppercase tracking-widest text-saffron mb-2">
                      {lang === 'mr' ? event.category.mr : event.category.en}
                    </span>
                    <h2 className="font-serif text-xl font-bold text-navy mb-2">
                      {lang === 'mr' ? event.title.mr : event.title.en}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-text-muted text-sm mb-3">
                      <span>🕐 {lang === 'mr' ? event.time : event.timeEn}</span>
                      <span>📍 {lang === 'mr' ? event.venue.mr : event.venue.en}</span>
                    </div>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {lang === 'mr' ? event.description.mr : event.description.en}
                    </p>
                  </div>
                </motion.article>
              ))}

              {eventsData.length === 0 && (
                <div className="text-center py-20 text-text-muted">
                  <p className="text-5xl mb-4">📅</p>
                  <p>{lang === 'mr' ? 'सध्या कोणतेही कार्यक्रम नाहीत' : 'No upcoming events'}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </PageWrapper>
    </>
  )
}
