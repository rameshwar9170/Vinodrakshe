import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import newsData from '../../data/news.json'
import SectionTitle from '../ui/SectionTitle'
import LazyImage from '../ui/LazyImage'

function NewsCard({ article, lang, t }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group bg-warm-white rounded-2xl overflow-hidden border border-gold/15 hover-lift hover:border-saffron/30 hover:shadow-lg"
    >
      <div className="relative h-40 bg-navy/10">
        <LazyImage
          src={article.image}
          alt={lang === 'mr' ? article.title.mr : article.title.en}
          width={600}
          height={400}
          className="absolute inset-0 h-full"
        />
        <span className="absolute top-3 left-3 text-xs font-semibold px-2 py-1 bg-saffron text-white rounded-full">
          {lang === 'mr' ? article.category.mr : article.category.en}
        </span>
      </div>
      <div className="p-4">
        <p className="text-text-light text-xs mb-1.5">{lang === 'mr' ? article.date : article.dateEn}</p>
        <h3 className="font-serif font-bold text-navy mb-2 group-hover:text-saffron transition-colors line-clamp-2">
          {lang === 'mr' ? article.title.mr : article.title.en}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed line-clamp-2 mb-3">
          {lang === 'mr' ? article.summary.mr : article.summary.en}
        </p>
        <Link to={`/news/${article.slug}`} className="text-saffron text-sm font-semibold hover:text-saffron-dark flex items-center gap-1">
          {t('buttons.read_more')} <span>→</span>
        </Link>
      </div>
    </motion.article>
  )
}

export default function NewsSection() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const featured = newsData.slice(0, 3)

  return (
    <section className="py-12 md:py-14 bg-warm-white" aria-labelledby="news-section-title">
      <div className="section-container">
        <div className="flex items-end justify-between mb-8">
          <SectionTitle
            id="news-section-title"
            eyebrow="बातम्या"
            title={t('sections.news')}
          />
          <Link to="/news" className="hidden sm:inline-flex text-saffron text-sm font-semibold hover:text-saffron-dark transition-colors items-center gap-1">
            {t('buttons.view_all')} <span>→</span>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map(article => (
            <NewsCard key={article.id} article={article} lang={lang} t={t} />
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Link to="/news" className="btn-outline">{t('buttons.view_all')}</Link>
        </div>
      </div>
    </section>
  )
}
