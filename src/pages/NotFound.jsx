import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'

export default function NotFound() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  return (
    <>
      <Helmet>
        <title>{`404 | ${t('not_found.title')}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <PageWrapper className="flex items-center justify-center bg-warm-white pt-24">
        <div className="text-center px-4 py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="text-9xl mb-6"
            aria-hidden="true"
          >
            🕉️
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-6xl font-bold text-navy mb-4"
          >
            404
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-serif text-2xl text-text-muted mb-3"
          >
            {t('not_found.title')}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-text-muted mb-10"
          >
            {t('not_found.message')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Link to="/" className="btn-primary text-base px-8 py-4">
              ← {t('not_found.home')}
            </Link>
          </motion.div>
        </div>
      </PageWrapper>
    </>
  )
}
