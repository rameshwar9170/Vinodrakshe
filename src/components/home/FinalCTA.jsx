import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import siteData from '../../data/site.json'

const WAIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
)

export default function FinalCTA() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const { phone } = siteData

  return (
    <section className="py-14 md:py-16 bg-navy relative overflow-hidden" aria-label="Call to action">
      {/* BG decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border-2 border-saffron" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full border-2 border-gold" />
      </div>

      <div className="section-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-gold-light text-xs font-semibold tracking-widest uppercase mb-3">जोडा आपले हात</span>
          <h2 className="font-serif text-display text-white font-bold mb-4">
            {lang === 'mr' ? 'आमच्यासोबत येण्यासाठी तयार आहात का?' : 'Ready to Join Us?'}
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-saffron to-gold rounded-full mx-auto mb-5" />
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto mb-7">
            {lang === 'mr'
              ? 'कोपरगाव व अहिल्यानगरच्या विकासात सहभागी व्हा. स्वयंसेवक नोंदणी करा किंवा थेट संपर्क करा.'
              : 'Participate in the development of Kopargaon and Ahilyanagar. Register as a volunteer or contact directly.'}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/volunteer" className="btn-primary text-base px-8 py-4">
              {t('sections.volunteer')}
            </Link>
            {phone !== '[PHONE_PLACEHOLDER]' ? (
              <a
                href={`https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent('नमस्कार, मला आपल्यासोबत जोडायचे आहे.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white text-base font-semibold rounded-lg transition-colors shadow-lg"
              >
                <WAIcon /> {t('buttons.whatsapp')}
              </a>
            ) : (
              <Link to="/contact" className="btn-secondary text-base px-8 py-4">
                {t('hero.cta_contact')}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
