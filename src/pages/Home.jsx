import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../components/layout/PageWrapper'
import Hero from '../components/home/Hero'
import Pillars from '../components/home/Pillars'
import StatsSection from '../components/home/StatsSection'
import TimelineSection from '../components/home/TimelineSection'
import SamajkaryaSlider from '../components/home/SamajkaryaSlider'
import NewsSection from '../components/home/NewsSection'
import GalleryPreview from '../components/home/GalleryPreview'
import FinalCTA from '../components/home/FinalCTA'
import siteData from '../data/site.json'

export default function Home() {
  const { i18n } = useTranslation()
  const lang = i18n.language

  return (
    <>
      <Helmet>
        <title>{lang === 'mr' ? siteData.name : siteData.nameEn} | मुख्यपृष्ठ</title>
        <meta name="description" content={lang === 'mr' ? siteData.bio.mr.slice(0, 160) : siteData.bio.en.slice(0, 160)} />
        <link rel="canonical" href={`https://${siteData.domain}/`} />
      </Helmet>
      <PageWrapper className="!pt-0">
        <Hero />
        <Pillars />
        <StatsSection />
        <TimelineSection />
        <SamajkaryaSlider />
        <NewsSection />
        <GalleryPreview />
        <FinalCTA />
      </PageWrapper>
    </>
  )
}
