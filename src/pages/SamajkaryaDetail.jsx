import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'
import samajData from '../data/samajkarya.json'
import siteData from '../data/site.json'

const WAIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
)

export default function SamajkaryaDetail() {
  const { slug } = useParams()
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const story = samajData.stories.find(s => s.slug === slug)

  if (!story) return <Navigate to="/samajkarya" replace />

  const shareText = encodeURIComponent(
    `${lang === 'mr' ? story.name : story.nameEn} – ${lang === 'mr' ? story.summary.mr : story.summary.en}\n\nhttps://${siteData.domain}/samajkarya/${story.slug}`
  )

  return (
    <>
      <Helmet>
        <title>{`${lang === 'mr' ? story.name : story.nameEn} | समाजकार्य | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content={lang === 'mr' ? story.summary.mr : story.summary.en} />
        <meta property="og:title" content={`${lang === 'mr' ? story.name : story.nameEn} – ${lang === 'mr' ? siteData.name : siteData.nameEn}`} />
        <meta property="og:description" content={lang === 'mr' ? story.summary.mr : story.summary.en} />
      </Helmet>

      <PageWrapper>
        <div className="bg-navy pt-28 pb-10">
          <div className="section-container">
            <Link to="/samajkarya" className="text-gold-light text-sm flex items-center gap-1 mb-4 hover:text-white transition-colors">
              ← {t('buttons.back')}
            </Link>
            <span className="text-xs font-semibold uppercase tracking-widest text-saffron mb-3 block">{story.category}</span>
            <h1 className="font-serif text-display text-white font-bold mb-4">
              {lang === 'mr' ? story.name : story.nameEn}
            </h1>
            <div className="flex flex-wrap gap-4 text-white/60 text-sm">
              <span>📍 {lang === 'mr' ? story.location : story.locationEn}</span>
              {story.age && <span>👤 {lang === 'mr' ? story.age : story.ageEn}</span>}
              <span>🏥 {lang === 'mr' ? story.condition : story.conditionEn}</span>
            </div>
          </div>
        </div>

        <section className="py-10 md:py-12 bg-warm-white">
          <div className="section-container max-w-3xl mx-auto">
            {/* Highlight box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-saffron/10 border border-saffron/30 rounded-2xl p-5 mb-6 text-center"
            >
              <p className="font-serif text-2xl font-bold text-saffron">
                {lang === 'mr' ? story.highlight : story.highlightEn}
              </p>
            </motion.div>

            {/* Story content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-text-dark leading-relaxed text-lg font-medium mb-6">
                {lang === 'mr' ? story.summary.mr : story.summary.en}
              </p>
              <div className="h-px bg-gold/20 my-8" />
              <p className="text-text-muted leading-relaxed">
                {lang === 'mr' ? story.detail.mr : story.detail.en}
              </p>
              {story.doctor && (
                <div className="mt-8 p-4 bg-warm-cream rounded-xl border border-gold/20">
                  <p className="text-sm text-text-muted">
                    <span className="font-semibold text-navy">{lang === 'mr' ? 'डॉक्टर:' : 'Doctor:'}</span> {story.doctor}
                  </p>
                </div>
              )}
            </motion.div>

            {/* WhatsApp Share */}
            <div className="flex flex-wrap gap-4 mt-10 pt-8 border-t border-gold/20">
              <a
                href={`https://api.whatsapp.com/send?text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                <WAIcon /> {t('buttons.share')} WhatsApp
              </a>
              <Link to="/samajkarya" className="btn-outline text-sm">
                ← {lang === 'mr' ? 'सर्व कहाण्या' : 'All Stories'}
              </Link>
            </div>

            {/* Consent note */}
            <p className="text-text-light text-xs mt-8 italic text-center">
              {t('samajkarya.consent_note')}
            </p>
          </div>
        </section>
      </PageWrapper>
    </>
  )
}
