import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import siteData from '../../data/site.json'

const NAV_LINKS = [
  { path: '/', key: 'nav.home' },
  { path: '/about', key: 'nav.about' },
  { path: '/samajkarya', key: 'nav.samajkarya' },
  { path: '/gallery', key: 'nav.gallery' },
  { path: '/news', key: 'nav.news' },
  { path: '/events', key: 'nav.events' },
  { path: '/contact', key: 'nav.contact' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const lang = i18n.language

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const toggleLang = () => {
    i18n.changeLanguage(lang === 'mr' ? 'en' : 'mr')
  }

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass ${
        scrolled ? 'shadow-lg shadow-navy/10' : 'shadow-sm'
      }`}
      role="banner"
    >
      <nav className="section-container flex items-center justify-between gap-2 h-16 md:h-20" aria-label="Main Navigation">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0 flex-1 lg:flex-initial" aria-label="Home">
          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-saffron flex items-center justify-center text-white font-serif font-bold text-base sm:text-lg shadow-md group-hover:scale-105 transition-transform">
            {siteData.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="font-serif font-bold text-lg sm:text-xl md:text-2xl leading-snug text-navy py-0.5 whitespace-nowrap">
              {lang === 'mr' ? siteData.name : siteData.nameEn}
            </p>
            <p className="text-[11px] sm:text-xs leading-normal text-saffron whitespace-nowrap">
              {lang === 'mr' ? 'उपाध्यक्ष, भाजपा अहिल्यानगर' : 'VP, BJP Ahilyanagar'}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1" role="list">
          {NAV_LINKS.map(({ path, key }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md
                  ${isActive ? 'text-saffron' : 'text-navy hover:text-saffron'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {t(key)}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4/5 bg-saffron rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right: Lang toggle + Help + Mobile trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            aria-label={`Switch to ${lang === 'mr' ? 'English' : 'मराठी'}`}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border text-xs font-semibold transition-all duration-200 border-navy/30 text-navy hover:border-saffron hover:text-saffron"
          >
            <span>{lang === 'mr' ? 'EN' : 'मर'}</span>
          </button>

          {/* Help CTA */}
          <Link
            to="/maddat"
            className="hidden md:inline-flex items-center gap-1 px-4 py-2 bg-saffron text-white text-xs font-semibold rounded-lg hover:bg-saffron-dark transition-colors shadow-md"
          >
            {t('nav.help')}
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden flex flex-col gap-1.5 p-2 rounded-md text-navy"
          >
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile Menu (outside <header> so backdrop-blur doesn't trap fixed positioning) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 top-16 md:top-20 bg-navy z-50 overflow-y-auto"
            aria-label="Mobile Navigation"
          >
            <div className="p-6 flex flex-col gap-2">
              {NAV_LINKS.map(({ path, key }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-4 rounded-xl font-serif text-lg transition-colors ${
                      isActive
                        ? 'bg-saffron/20 text-saffron border border-saffron/30'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {t(key)}
                </NavLink>
              ))}
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                <Link to="/maddat" className="btn-primary justify-center text-base">
                  {t('nav.help')}
                </Link>
                <button
                  onClick={toggleLang}
                  className="border border-white/30 text-white py-3 rounded-xl text-base font-medium hover:bg-white/5"
                >
                  {lang === 'mr' ? 'Switch to English' : 'मराठीत पहा'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
