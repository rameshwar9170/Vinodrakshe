import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import galleryData from '../../data/gallery.json'
import SectionTitle from '../ui/SectionTitle'
import LazyImage from '../ui/LazyImage'

export default function GalleryPreview() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const preview = galleryData.slice(0, 6)

  return (
    <section className="py-12 md:py-14 bg-warm-cream" aria-labelledby="gallery-preview-title">
      <div className="section-container">
        <div className="flex items-end justify-between mb-8">
          <SectionTitle
            id="gallery-preview-title"
            eyebrow="गॅलरी"
            title={t('sections.gallery')}
          />
          <Link to="/gallery" className="hidden sm:inline-flex text-saffron text-sm font-semibold hover:text-saffron-dark items-center gap-1">
            {t('buttons.view_all')} <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {preview.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className={`relative overflow-hidden rounded-xl bg-navy/10 group cursor-pointer ${i === 0 ? 'row-span-2' : ''}`}
              style={{ aspectRatio: i === 0 ? '1/2' : '1/1' }}
            >
              <LazyImage
                src={item.src}
                alt={lang === 'mr' ? item.alt.mr : item.alt.en}
                width={item.width}
                height={item.height}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3 text-center">
                <span className="text-white text-sm font-medium">
                  {lang === 'mr' ? item.alt.mr : item.alt.en}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-6">
          <Link to="/gallery" className="btn-outline">{t('buttons.view_all')}</Link>
        </div>
      </div>
    </section>
  )
}
