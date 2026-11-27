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
  village: z.string().min(2, t('form.required')),
  issue_type: z.string().min(1, t('form.required')),
  message: z.string().min(10, t('form.required')),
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

export default function Maddat() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [status, setStatus] = useState(null)

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema(t)),
  })

  const onSubmit = async (data) => {
    if (data.honeypot) return
    try {
      await axios.post('/api/maddat', data)
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const helpTypes = [
    { value: 'medical', label: lang === 'mr' ? 'वैद्यकीय मदत' : 'Medical Help' },
    { value: 'education', label: lang === 'mr' ? 'शैक्षणिक मदत' : 'Educational Help' },
    { value: 'ration', label: lang === 'mr' ? 'रेशन / अन्न मदत' : 'Ration / Food Help' },
    { value: 'road', label: lang === 'mr' ? 'रस्ता / पाणी / वीज' : 'Road / Water / Electricity' },
    { value: 'complaint', label: lang === 'mr' ? 'तक्रार' : 'Complaint' },
    { value: 'other', label: lang === 'mr' ? 'इतर' : 'Other' },
  ]

  return (
    <>
      <Helmet>
        <title>{`${lang === 'mr' ? 'मदत मागा / तक्रार नोंदवा' : 'Get Help / Register Complaint'} | ${lang === 'mr' ? siteData.name : siteData.nameEn}`}</title>
        <meta name="description" content="मदत मागा किंवा तक्रार नोंदवा – कोपरगाव, अहिल्यानगर" />
      </Helmet>

      <PageWrapper>
        <div className="bg-navy pt-28 pb-10">
          <div className="section-container max-w-2xl mx-auto">
            <span className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-2 block">मदत</span>
            <h1 className="font-serif text-display text-white font-bold mb-2">
              {lang === 'mr' ? 'मदत मागा / तक्रार नोंदवा' : 'Get Help / Register Complaint'}
            </h1>
            <p className="text-white/60 text-sm sm:text-base">
              {lang === 'mr'
                ? 'कोणतीही अडचण असल्यास येथे नोंद करा. आम्ही शक्य तितक्या लवकर संपर्क करू.'
                : 'Register any difficulty here. We will contact you as soon as possible.'}
            </p>
          </div>
        </div>

        <section className="py-10 md:py-12 bg-warm-white">
          <div className="section-container max-w-2xl mx-auto">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-warm-cream p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-gold/20 shadow-sm" noValidate>
              <input type="text" {...register('honeypot')} className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField label={t('form.name')} error={errors.name}>
                  <input {...register('name')} type="text" placeholder={lang === 'mr' ? 'पूर्ण नाव' : 'Full name'} className={inputClass} autoComplete="name" />
                </FormField>
                <FormField label={t('form.phone')} error={errors.phone}>
                  <input {...register('phone')} type="tel" placeholder="98765 43210" className={inputClass} inputMode="numeric" />
                </FormField>
              </div>

              <FormField label={lang === 'mr' ? 'गाव / शहर' : 'Village / City'} error={errors.village}>
                <input {...register('village')} type="text" placeholder={lang === 'mr' ? 'तुमचे गाव / शहर' : 'Your village / city'} className={inputClass} />
              </FormField>

              <FormField label={lang === 'mr' ? 'मदतीचा प्रकार' : 'Type of Help'} error={errors.issue_type}>
                <select {...register('issue_type')} className={`${inputClass} appearance-none`}>
                  <option value="">{lang === 'mr' ? 'प्रकार निवडा' : 'Select type'}</option>
                  {helpTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </FormField>

              <FormField label={lang === 'mr' ? 'समस्येचे वर्णन' : 'Problem Description'} error={errors.message}>
                <textarea {...register('message')} rows={5} placeholder={lang === 'mr' ? 'तुमची समस्या विस्ताराने सांगा…' : 'Describe your problem in detail…'} className={inputClass} />
              </FormField>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary justify-center py-4 text-base disabled:opacity-60"
              >
                {isSubmitting ? (lang === 'mr' ? 'पाठवत आहे…' : 'Sending…') : (lang === 'mr' ? 'मदत मागा' : 'Request Help')}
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
