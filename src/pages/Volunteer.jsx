import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import PageWrapper from '../components/layout/PageWrapper'
import siteData from '../data/site.json'

const schema = (t) => z.object({
  name: z.string().min(2, t('form.required')),
  phone: z.string().regex(/^[6-9]\d{9}$/, t('form.invalid_phone')),
  email: z.string().email(t('form.invalid_email')).optional().or(z.literal('')),
  area: z.string().min(2, t('form.required')),
  skills: z.string().min(2, t('form.required')),
  honeypot: z.string().max(0),
})

const inputClass = "w-full px-4 py-3 border border-gold/20 rounded-xl bg-warm-cream focus:outline-none focus:ring-2 focus:ring-saffron/40 text-sm"

function FormField({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>
      {children}
      {error && <p role="alert" className="text-red-600 text-xs mt-1">{error.message}</p>}
    </div>
  )
}

export default function Volunteer() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [status, setStatus] = useState(null)

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema(t)),
  })

  const onSubmit = async (data) => {
    if (data.honeypot) return
    try {
      await axios.post('/api/volunteer', data)
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Helmet>
        <title>{`${t('sections.volunteer')} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content="स्वयंसेवक नोंदणी – कोपरगाव, अहिल्यानगर भाजपा" />
      </Helmet>

      <PageWrapper>
        <div className="bg-navy pt-28 pb-10">
          <div className="section-container max-w-2xl mx-auto">
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">स्वयंसेवक</span>
            <h1 className="font-serif text-display text-white font-bold mb-2">{t('sections.volunteer')}</h1>
            <p className="text-white/60 text-sm sm:text-base">
              {lang === 'mr'
                ? 'कोपरगाव व अहिल्यानगरच्या विकासात सहभागी व्हा. तुमची माहिती भरा आणि आमच्या टीमचा भाग व्हा.'
                : 'Participate in the development of Kopargaon and Ahilyanagar. Fill your information and become part of our team.'}
            </p>
          </div>
        </div>

        <section className="py-10 md:py-12 bg-warm-white">
          <div className="section-container max-w-2xl mx-auto">
            {/* Benefits */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
              {[
                { icon: '🤝', label: lang === 'mr' ? 'समाजसेवा' : 'Social Service' },
                { icon: '🌸', label: lang === 'mr' ? 'पक्ष सदस्यत्व' : 'Party Membership' },
                { icon: '📣', label: lang === 'mr' ? 'आवाज उठवा' : 'Raise Your Voice' },
              ].map((b, i) => (
                <div key={i} className="text-center p-2.5 sm:p-3 bg-warm-cream rounded-xl border border-gold/20">
                  <div className="text-xl sm:text-2xl mb-1">{b.icon}</div>
                  <p className="text-[11px] sm:text-xs font-medium text-navy">{b.label}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-warm-cream p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-gold/20 shadow-sm" noValidate>
              <input type="text" {...register('honeypot')} className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField label={t('form.name')} error={errors.name}>
                  <input {...register('name')} type="text" className={inputClass} autoComplete="name" />
                </FormField>
                <FormField label={t('form.phone')} error={errors.phone}>
                  <input {...register('phone')} type="tel" className={inputClass} inputMode="numeric" />
                </FormField>
              </div>

              <FormField label={`${t('form.email')} (${lang === 'mr' ? 'ऐच्छिक' : 'optional'})`} error={errors.email}>
                <input {...register('email')} type="email" className={inputClass} />
              </FormField>

              <FormField label={lang === 'mr' ? 'क्षेत्र / गाव' : 'Area / Village'} error={errors.area}>
                <input {...register('area')} type="text" className={inputClass} />
              </FormField>

              <FormField label={lang === 'mr' ? 'तुमचे कौशल्य' : 'Your Skills'} error={errors.skills}>
                <textarea {...register('skills')} rows={3} placeholder={lang === 'mr' ? 'उदा. सोशल मीडिया, भाषण, संघटन, वाहतूक…' : 'e.g. Social media, Speech, Organization, Transport…'} className={inputClass} />
              </FormField>

              <button type="submit" disabled={isSubmitting} className="w-full btn-primary justify-center py-4 text-base disabled:opacity-60">
                {isSubmitting ? (lang === 'mr' ? 'नोंदणी होत आहे…' : 'Registering…') : t('buttons.volunteer')}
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
          </div>
        </section>
      </PageWrapper>
    </>
  )
}
