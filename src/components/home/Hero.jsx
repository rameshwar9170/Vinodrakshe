import { useTranslation } from 'react-i18next'
import siteData from '../../data/site.json'

export default function Hero() {
  const { i18n } = useTranslation()
  const lang = i18n.language
  const altText = lang === 'mr' ? siteData.name : siteData.nameEn

  return (
    <section
      className="relative w-full pt-[92px] md:pt-[112px] overflow-hidden"
      aria-label="Hero Section"
    >
      {/* Mobile Banner (< 768px) */}
      <img
        src="/asset/hero-mobile.jpg"
        alt={altText}
        width={800}
        height={578}
        className="block md:hidden w-full h-auto"
        fetchpriority="high"
      />
      {/* Laptop / Desktop Banner (>= 768px) */}
      <img
        src="/asset/hero-desktop.jpg"
        alt={altText}
        width={1024}
        height={476}
        className="hidden md:block w-full h-auto"
        fetchpriority="high"
      />
    </section>
  )
}
