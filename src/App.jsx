import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Ticker from './components/layout/Ticker'
import SkeletonLoader from './components/ui/SkeletonLoader'

// Lazy-loaded pages
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Samajkarya = lazy(() => import('./pages/Samajkarya'))
const SamajkaryaDetail = lazy(() => import('./pages/SamajkaryaDetail'))
const Gallery = lazy(() => import('./pages/Gallery'))
const News = lazy(() => import('./pages/News'))
const NewsArticle = lazy(() => import('./pages/NewsArticle'))
const Contact = lazy(() => import('./pages/Contact'))
const Maddat = lazy(() => import('./pages/Maddat'))
const Events = lazy(() => import('./pages/Events'))
const Volunteer = lazy(() => import('./pages/Volunteer'))
const Admin = lazy(() => import('./pages/Admin'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <>
      {!isAdmin && <Navbar />}
      {!isAdmin && <Ticker />}
      <AnimatePresence mode="wait">
        <Suspense fallback={<SkeletonLoader />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/samajkarya" element={<Samajkarya />} />
            <Route path="/samajkarya/:slug" element={<SamajkaryaDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsArticle />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/maddat" element={<Maddat />} />
            <Route path="/events" element={<Events />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/admin/*" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      {!isAdmin && <Footer />}
    </>
  )
}

function LenisInit() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <LenisInit />
      <ScrollToTop />
      <a href="#main-content" className="skip-link">मुख्य सामग्रीवर जा</a>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
