import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'
import SectionTitle from '../components/ui/SectionTitle'
import LazyImage from '../components/ui/LazyImage'
import galleryData from '../data/gallery.json'
import siteData from '../data/site.json'

const categories = ['all', 'events', 'samajkarya', 'rally']

export default function Gallery() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const filtered = filter === 'all' ? galleryData : galleryData.filter(g => g.category === filter)

  return (
    <>
      <Helmet>
        <title>{`${t('sections.gallery')} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content="फोटो गॅलरी – राजकीय कार्यक्रम, समाजकार्य, जनसभा" />
        <link rel="canonical" href={`https://${siteData.domain}/gallery`} />
      </Helmet>

      <PageWrapper>
        <div className="bg-navy pt-28 pb-10">
          <div className="section-container">
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">गॅलरी</span>
            <h1 className="font-serif text-display text-white font-bold">{t('sections.gallery')}</h1>
          </div>
        </div>

        <section className="py-10 md:py-12 bg-warm-white">
          <div className="section-container">
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Gallery filter">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  aria-pressed={filter === cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === cat ? 'bg-saffron text-white shadow-md' : 'bg-warm-cream text-text-muted hover:bg-saffron/10'
                  }`}
                >
                  {t(`gallery.${cat}`)}
                </button>
              ))}
            </div>

            {/* Masonry grid */}
            <motion.div layout className="columns-1 xs:columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
              <AnimatePresence>
                {filtered.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setLightbox(item)}
                    className="relative overflow-hidden rounded-xl bg-navy/10 cursor-pointer group break-inside-avoid mb-3"
                    role="button"
                    tabIndex={0}
                    aria-label={lang === 'mr' ? item.alt.mr : item.alt.en}
                    onKeyDown={e => e.key === 'Enter' && setLightbox(item)}
                  >
                    <LazyImage
                      src={item.src}
                      alt={lang === 'mr' ? item.alt.mr : item.alt.en}
                      width={item.width}
                      height={item.height}
                      className="w-full"
                    />
                    <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <p className="text-white text-xs font-medium">{lang === 'mr' ? item.alt.mr : item.alt.en}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="text-center py-20 text-text-muted">
                <p className="text-5xl mb-4">📷</p>
                <p>{lang === 'mr' ? 'फोटो उपलब्ध नाहीत' : 'No photos available'}</p>
              </div>
            )}
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightbox(null)}
              role="dialog"
              aria-modal="true"
              aria-label="Image lightbox"
            >
              <button
                className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl z-10"
                onClick={() => setLightbox(null)}
                aria-label={t('gallery.close')}
              >
                ×
              </button>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={e => e.stopPropagation()}
                className="relative max-w-4xl w-full max-h-[90vh] rounded-2xl overflow-hidden bg-navy flex flex-col"
              >
                <img
                  src={lightbox.src}
                  alt={lang === 'mr' ? lightbox.alt.mr : lightbox.alt.en}
                  className="w-full max-h-[75vh] object-contain bg-black"
                />
                <div className="p-4">
                  <p className="text-white text-sm">{lang === 'mr' ? lightbox.alt.mr : lightbox.alt.en}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </PageWrapper>
    </>
  )
}
