import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'
import SectionTitle from '../components/ui/SectionTitle'
import newsData from '../data/news.json'
import siteData from '../data/site.json'

export default function News() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const categories = ['all', ...new Set(newsData.map(n => lang === 'mr' ? n.category.mr : n.category.en))]

  const filtered = newsData.filter(a => {
    const title = lang === 'mr' ? a.title.mr : a.title.en
    const cat = lang === 'mr' ? a.category.mr : a.category.en
    const matchSearch = !search || title.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'all' || cat === category
    return matchSearch && matchCat
  })

  const WAIcon = () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  )

  return (
    <>
      <Helmet>
        <title>{`${t('sections.news')} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content="ताज्या बातम्या – भाजपा अहिल्यानगर, कोपरगाव विकास" />
        <link rel="canonical" href={`https://${siteData.domain}/news`} />
      </Helmet>

      <PageWrapper>
        <div className="bg-navy pt-28 pb-10">
          <div className="section-container">
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">बातम्या</span>
            <h1 className="font-serif text-display text-white font-bold">{t('sections.news')}</h1>
          </div>
        </div>

        <section className="py-10 md:py-12 bg-warm-white">
          <div className="section-container">
            {/* Search & filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex-1 relative">
                <input
                  type="search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={lang === 'mr' ? 'बातम्या शोधा…' : 'Search news…'}
                  aria-label={lang === 'mr' ? 'बातम्या शोधा' : 'Search news'}
                  className="w-full px-4 py-3 pl-10 border border-gold/20 rounded-xl bg-warm-cream focus:outline-none focus:ring-2 focus:ring-saffron/40 text-sm"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light">🔍</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    aria-pressed={category === cat}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      category === cat ? 'bg-saffron text-white' : 'bg-warm-cream text-text-muted hover:bg-saffron/10'
                    }`}
                  >
                    {cat === 'all' ? (lang === 'mr' ? 'सर्व' : 'All') : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article, i) => {
                const shareText = encodeURIComponent(
                  `${lang === 'mr' ? article.title.mr : article.title.en}\nhttps://${siteData.domain}/news/${article.slug}`
                )
                return (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="group bg-warm-cream rounded-2xl overflow-hidden border border-gold/15 hover-lift hover:border-saffron/30"
                  >
                    <div className="relative h-48 bg-navy/10">
                      <img
                        src={article.image}
                        alt={lang === 'mr' ? article.title.mr : article.title.en}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 text-xs font-semibold px-2 py-1 bg-saffron text-white rounded-full">
                        {lang === 'mr' ? article.category.mr : article.category.en}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-text-light text-xs mb-2">{lang === 'mr' ? article.date : article.dateEn}</p>
                      <h2 className="font-serif font-bold text-navy mb-3 group-hover:text-saffron transition-colors">
                        {lang === 'mr' ? article.title.mr : article.title.en}
                      </h2>
                      <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">
                        {lang === 'mr' ? article.summary.mr : article.summary.en}
                      </p>
                      <div className="flex items-center gap-3">
                        {/* WhatsApp share first (mobile) */}
                        <a
                          href={`https://api.whatsapp.com/send?text=${shareText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Share on WhatsApp"
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white text-xs font-semibold rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <WAIcon /> Share
                        </a>
                        <Link
                          to={`/news/${article.slug}`}
                          className="text-saffron text-sm font-semibold hover:text-saffron-dark flex items-center gap-1 ml-auto"
                        >
                          {t('buttons.read_more')} →
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20 text-text-muted">
                <p className="text-5xl mb-4">📰</p>
                <p>{lang === 'mr' ? 'बातम्या सापडल्या नाहीत' : 'No news found'}</p>
              </div>
            )}
          </div>
        </section>
      </PageWrapper>
    </>
  )
}
