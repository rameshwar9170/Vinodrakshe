import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'
import SectionTitle from '../components/ui/SectionTitle'
import TimelineSection from '../components/home/TimelineSection'
import siteData from '../data/site.json'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
}

export default function About() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  const positions = [
    { period: '2020–2026', role: lang === 'mr' ? 'उपाध्यक्ष, भारतीय जनता पार्टी, अहिल्यानगर' : 'Vice President, BJP Ahilyanagar', icon: '🌸' },
    { period: '2011–2014', role: lang === 'mr' ? 'नगराध्यक्ष, कोपरगाव नगर परिषद' : 'Mayor, Kopargaon Municipal Council', icon: '🏙️' },
    { period: '2010–2015', role: lang === 'mr' ? 'सभापती, नगर परिषद शिक्षण मंडळ' : 'Chairman, Municipal Education Board', icon: '🎓' },
    { period: '2016–2020', role: lang === 'mr' ? 'उपाध्यक्ष, अहिल्यानगर जिल्हा भाजपा' : 'Vice President, Ahilyanagar District BJP', icon: '🏛️' },
  ]

  return (
    <>
      <Helmet>
        <title>{`${lang === 'mr' ? 'माहिती' : 'About'} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content={lang === 'mr' ? siteData.bio.mr.slice(0, 160) : siteData.bio.en.slice(0, 160)} />
        <link rel="canonical" href={`https://${siteData.domain}/about`} />
      </Helmet>

      <PageWrapper>
        {/* Page Hero */}
        <div className="bg-navy pt-28 pb-10 md:pb-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-saffron blur-3xl" />
          </div>
          <div className="section-container relative z-10">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">परिचय</span>
              <h1 className="font-serif text-display text-white font-bold mb-2">
                {lang === 'mr' ? siteData.name : siteData.nameEn}
              </h1>
              <p className="text-gold-light text-base sm:text-lg">{lang === 'mr' ? siteData.currentPost : siteData.currentPostEn}</p>
            </motion.div>
          </div>
        </div>

        {/* Bio section */}
        <section className="py-10 md:py-12 bg-warm-white" aria-labelledby="bio-title">
          <div className="section-container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Portrait placeholder */}
              <motion.div
                custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="lg:col-span-1"
              >
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-[3/4] bg-gradient-to-br from-navy to-navy-mid flex items-center justify-center shadow-2xl">
                  <img
                    src="/asset/profile.jpeg"
                    alt={lang === 'mr' ? siteData.name : siteData.nameEn}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="hidden flex-col items-center justify-center text-white p-8 text-center absolute inset-0">
                    <div className="w-24 h-24 rounded-full bg-saffron flex items-center justify-center text-5xl font-serif font-bold mb-4">
                      {siteData.name.charAt(0)}
                    </div>
                    <p className="font-serif text-2xl font-bold">{lang === 'mr' ? siteData.name : siteData.nameEn}</p>
                    <p className="text-gold-light text-sm mt-2">[PHOTO_PLACEHOLDER]</p>
                  </div>
                  {/* Gold border accent */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-gold/30 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <p className="text-gold-light text-xs tracking-widest uppercase">भाजपा, अहिल्यानगर</p>
                  </div>
                </div>
              </motion.div>

              {/* Bio content */}
              <div className="lg:col-span-2 space-y-5">
                <SectionTitle
                  id="bio-title"
                  eyebrow="जीवनपरिचय"
                  title={t('sections.about')}
                />
                <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  <p className="text-text-muted leading-relaxed text-base mb-4">
                    {lang === 'mr' ? siteData.bio.mr : siteData.bio.en}
                  </p>
                  <blockquote className="border-l-4 border-saffron pl-5 py-1.5 my-5">
                    <p className="font-serif text-xl text-navy italic">
                      &ldquo;{lang === 'mr' ? siteData.vision.mr : siteData.vision.en}&rdquo;
                    </p>
                    <footer className="mt-3 text-saffron text-sm font-semibold">
                      — {lang === 'mr' ? siteData.name : siteData.nameEn}
                    </footer>
                  </blockquote>
                </motion.div>

                {/* Positions held */}
                <div>
                  <h3 className="font-serif text-xl font-bold text-navy mb-6">
                    {lang === 'mr' ? 'पदे' : 'Positions Held'}
                  </h3>
                  <div className="space-y-3">
                    {positions.map((p, i) => (
                      <motion.div
                        key={i}
                        custom={i}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex items-center gap-4 p-4 bg-warm-cream rounded-xl border border-gold/15 hover:border-saffron/30 transition-colors"
                      >
                        <span className="text-2xl shrink-0">{p.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-navy">{p.role}</p>
                        </div>
                        <span className="text-xs text-saffron font-bold shrink-0 bg-saffron/10 px-2 py-1 rounded-full">
                          {p.period}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TimelineSection />
      </PageWrapper>
    </>
  )
}
