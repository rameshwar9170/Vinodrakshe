import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import axios from 'axios'
import PageWrapper from '../components/layout/PageWrapper'
import SectionTitle from '../components/ui/SectionTitle'
import siteData from '../data/site.json'

const schema = (t) => z.object({
  name: z.string().min(2, t('form.required')),
  phone: z.string().regex(/^[6-9]\d{9}$/, t('form.invalid_phone')),
  email: z.string().email(t('form.invalid_email')).optional().or(z.literal('')),
  issue_type: z.string().min(1, t('form.required')),
  message: z.string().min(10, t('form.required')),
  honeypot: z.string().max(0),
})

const WAIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
)

function FormField({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>
      {children}
      {error && <p role="alert" className="text-red-600 text-xs mt-1">{error.message}</p>}
    </div>
  )
}

const inputClass = "w-full px-4 py-3 border border-gold/20 rounded-xl bg-warm-cream focus:outline-none focus:ring-2 focus:ring-saffron/40 text-sm text-text-dark placeholder-text-light"
const selectClass = `${inputClass} appearance-none`

export default function Contact() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [status, setStatus] = useState(null)
  const { phone, email, address, addressEn } = siteData

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema(t)),
  })

  const onSubmit = async (data) => {
    if (data.honeypot) return
    try {
      await axios.post('/api/contact', data)
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const issueTypes = Object.entries(t('form.issue_types', { returnObjects: true }))

  return (
    <>
      <Helmet>
        <title>{`${t('sections.contact')} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content="संपर्क करा – कोपरगाव, अहिल्यानगर" />
        <link rel="canonical" href={`https://${siteData.domain}/contact`} />
      </Helmet>

      <PageWrapper>
        <div className="bg-navy pt-28 pb-10">
          <div className="section-container">
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">संपर्क</span>
            <h1 className="font-serif text-display text-white font-bold">{t('sections.contact')}</h1>
          </div>
        </div>

        <section className="py-10 md:py-12 bg-warm-white">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact info */}
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                <SectionTitle eyebrow="माहिती" title={t('contact.address_label')} />

                <div className="space-y-4 mt-5">
                  <div className="flex items-start gap-4 p-4 bg-warm-cream rounded-2xl border border-gold/20">
                    <span className="text-2xl shrink-0">📍</span>
                    <div>
                      <p className="font-semibold text-navy mb-1">{t('contact.address_label')}</p>
                      <p className="text-text-muted text-sm">{lang === 'mr' ? address : addressEn}</p>
                    </div>
                  </div>
                  {phone !== '[PHONE_PLACEHOLDER]' && (
                    <div className="flex items-center gap-4 p-5 bg-warm-cream rounded-2xl border border-gold/20">
                      <span className="text-2xl shrink-0">📞</span>
                      <div>
                        <p className="font-semibold text-navy mb-1">{t('contact.phone_label')}</p>
                        <a href={`tel:${phone}`} className="text-saffron text-sm font-medium hover:text-saffron-dark">{phone}</a>
                      </div>
                    </div>
                  )}
                  {email !== '[EMAIL_PLACEHOLDER]' && (
                    <div className="flex items-center gap-4 p-5 bg-warm-cream rounded-2xl border border-gold/20">
                      <span className="text-2xl shrink-0">✉️</span>
                      <div>
                        <p className="font-semibold text-navy mb-1">{t('contact.email_label')}</p>
                        <a href={`mailto:${email}`} className="text-saffron text-sm font-medium hover:text-saffron-dark">{email}</a>
                      </div>
                    </div>
                  )}

                  {/* WhatsApp CTA */}
                  {phone !== '[PHONE_PLACEHOLDER]' && (
                    <a
                      href={`https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent('नमस्कार, मला मदत हवी आहे.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-5 bg-green-600/10 border border-green-600/30 rounded-2xl hover:bg-green-600/20 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <WAIcon />
                      </div>
                      <div>
                        <p className="font-semibold text-navy">{t('buttons.whatsapp')}</p>
                        <p className="text-text-muted text-sm">{lang === 'mr' ? 'त्वरित प्रतिसाद मिळेल' : 'Get instant response'}</p>
                      </div>
                    </a>
                  )}
                </div>

                {/* Map placeholder */}
                <div className="mt-8 h-56 bg-gradient-to-br from-navy/10 to-navy/5 rounded-2xl border border-gold/20 flex items-center justify-center">
                  <div className="text-center text-text-muted">
                    <span className="text-4xl mb-2 block">🗺️</span>
                    <p className="text-sm">[MAP_PLACEHOLDER]</p>
                    <p className="text-xs mt-1">{lang === 'mr' ? 'Google Maps येथे जोडा' : 'Add Google Maps embed here'}</p>
                  </div>
                </div>
              </motion.div>

              {/* Form */}
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                <SectionTitle eyebrow="संदेश" title={lang === 'mr' ? 'संदेश पाठवा' : 'Send a Message'} />

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-5" noValidate>
                  {/* Honeypot */}
                  <input type="text" {...register('honeypot')} className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  <FormField label={t('form.name')} error={errors.name}>
                    <input {...register('name')} type="text" placeholder={lang === 'mr' ? 'तुमचे पूर्ण नाव' : 'Your full name'} className={inputClass} autoComplete="name" />
                  </FormField>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField label={t('form.phone')} error={errors.phone}>
                      <input {...register('phone')} type="tel" placeholder="98765 43210" className={inputClass} autoComplete="tel" inputMode="numeric" />
                    </FormField>
                    <FormField label={`${t('form.email')} (${lang === 'mr' ? 'ऐच्छिक' : 'optional'})`} error={errors.email}>
                      <input {...register('email')} type="email" placeholder="you@example.com" className={inputClass} autoComplete="email" />
                    </FormField>
                  </div>

                  <FormField label={t('form.issue_type')} error={errors.issue_type}>
                    <select {...register('issue_type')} className={selectClass}>
                      <option value="">{lang === 'mr' ? 'प्रकार निवडा' : 'Select type'}</option>
                      {issueTypes.map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label={t('form.message')} error={errors.message}>
                    <textarea {...register('message')} rows={5} placeholder={lang === 'mr' ? 'तुमचा संदेश येथे लिहा…' : 'Write your message here…'} className={inputClass} />
                  </FormField>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (lang === 'mr' ? 'पाठवत आहे…' : 'Sending…') : t('form.submit')}
                  </button>

                  {status === 'success' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 text-sm text-center" role="alert">
                      ✅ {t('form.success')}
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm text-center" role="alert">
                      ❌ {t('form.error')}
                    </motion.div>
                  )}
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </PageWrapper>
    </>
  )
}
