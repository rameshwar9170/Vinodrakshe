import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import siteData from '../../data/site.json'

const FBIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
  </svg>
)
const IGIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
  </svg>
)
const YTIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)
const WAIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const QUICK_LINKS = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/samajkarya', key: 'nav.samajkarya' },
  { to: '/news', key: 'nav.news' },
  { to: '/gallery', key: 'nav.gallery' },
  { to: '/contact', key: 'nav.contact' },
  { to: '/maddat', key: 'nav.help' },
]

export default function Footer() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const year = new Date().getFullYear()
  const { socials, phone, email, address, addressEn } = siteData

  const hasAnySocial =
    socials.facebook !== '[FB_URL]' ||
    socials.instagram !== '[IG_URL]' ||
    socials.youtube !== '[YT_URL]' ||
    phone !== '[PHONE_PLACEHOLDER]'

  return (
    <footer className="bg-navy text-white/80 pt-8 sm:pt-10 pb-5 sm:pb-6 border-t border-gold/15" role="contentinfo">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand col */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 shrink-0 rounded-full bg-saffron flex items-center justify-center text-white font-serif font-bold text-lg shadow-md">
                  {siteData.name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif font-bold text-white text-base">{lang === 'mr' ? siteData.name : siteData.nameEn}</p>
                  <p className="text-gold-light text-xs">
                    {lang === 'mr' ? 'भाजपा, अहिल्यानगर' : 'BJP, Ahilyanagar'}
                  </p>
                </div>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              {lang === 'mr' ? siteData.tagline : siteData.taglineEn}
            </p>
            {/* Socials */}
            {hasAnySocial && (
              <div className="flex items-center gap-3 mt-4">
                {socials.facebook !== '[FB_URL]' && (
                  <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-saffron flex items-center justify-center transition-colors">
                    <FBIcon />
                  </a>
                )}
                {socials.instagram !== '[IG_URL]' && (
                  <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-saffron flex items-center justify-center transition-colors">
                    <IGIcon />
                  </a>
                )}
                {socials.youtube !== '[YT_URL]' && (
                  <a href={socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-saffron flex items-center justify-center transition-colors">
                    <YTIcon />
                  </a>
                )}
                {phone !== '[PHONE_PLACEHOLDER]' && (
                  <a href={`https://wa.me/${phone.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors">
                    <WAIcon />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif font-bold text-white text-sm sm:text-base mb-3 sm:mb-4">{t('footer.quick_links')}</h3>
            <ul className="grid grid-cols-2 sm:flex sm:flex-col gap-x-4 gap-y-2">
              {QUICK_LINKS.map(({ to, key }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-white/65 hover:text-saffron transition-colors flex items-center gap-1.5">
                    <span className="text-saffron">›</span> {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif font-bold text-white text-sm sm:text-base mb-3 sm:mb-4">{t('contact.address_label')}</h3>
            <address className="not-italic space-y-2.5 text-sm text-white/65">
              <p className="flex items-start gap-2">
                <span className="text-gold mt-0.5 shrink-0">📍</span>
                <span>{lang === 'mr' ? address : addressEn}</span>
              </p>
              {phone !== '[PHONE_PLACEHOLDER]' && (
                <p className="flex items-center gap-2">
                  <span className="text-gold shrink-0">📞</span>
                  <a href={`tel:${phone}`} className="hover:text-white transition-colors">{phone}</a>
                </p>
              )}
              {email !== '[EMAIL_PLACEHOLDER]' && (
                <p className="flex items-center gap-2">
                  <span className="text-gold shrink-0">✉️</span>
                  <a href={`mailto:${email}`} className="hover:text-white transition-colors break-all">{email}</a>
                </p>
              )}
            </address>
          </div>

          {/* Help CTA */}
          <div className="lg:col-span-2">
            <h3 className="font-serif font-bold text-white text-sm sm:text-base mb-3 sm:mb-4">
              {lang === 'mr' ? 'मदत हवी?' : 'Need Help?'}
            </h3>
            <p className="text-sm text-white/65 mb-3">
              {lang === 'mr'
                ? 'कोणतीही समस्या असल्यास थेट संपर्क करा.'
                : 'Contact directly for any issue.'}
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
              {phone !== '[PHONE_PLACEHOLDER]' && (
                <a
                  href={`https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent('नमस्कार, मला मदत हवी आहे.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <WAIcon />
                  {t('buttons.whatsapp')}
                </a>
              )}
              <Link to="/maddat" className="btn-outline justify-center text-sm py-2.5 px-4">
                {t('nav.help')}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left text-xs text-white/45">
          <p>© {year} {lang === 'mr' ? siteData.name : siteData.nameEn}. {t('footer.rights')}</p>
          <p>{t('footer.made_with')}</p>
          <p>{t('footer.disclaimer')}</p>
        </div>
      </div>
    </footer>
  )
}
