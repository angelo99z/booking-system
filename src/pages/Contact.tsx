import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import type { ContactFormData } from '../types'

const initialForm: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  gdprConsent: false,
}

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState<ContactFormData>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const e: Partial<Record<keyof ContactFormData, string>> = {}
    if (!form.name.trim()) e.name = t('common.required')
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('common.required')
    if (!form.subject.trim()) e.subject = t('common.required')
    if (!form.message.trim()) e.message = t('common.required')
    if (!form.gdprConsent) e.gdprConsent = t('common.required')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  const INFO_ITEMS = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: t('contact.info.address'),
      value: 'Keizersgracht 452\n1016 GD Amsterdam\nThe Netherlands',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: t('contact.info.phone'),
      value: '+31 20 123 4567',
      href: 'tel:+31201234567',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: t('contact.info.email'),
      value: 'info@lexbook.nl',
      href: 'mailto:info@lexbook.nl',
    },
  ]

  return (
    <div>
      {/* Header */}
      <section className="bg-navy-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('contact.title')}</h1>
          <p className="text-navy-300 text-lg max-w-xl mx-auto">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="py-20 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-md border border-navy-100 p-8">
                <h2 className="text-2xl font-serif font-bold text-navy-900 mb-6">{t('contact.form.title')}</h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
                      <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-navy-900 mb-2">{t('contact.form.success.title')}</h3>
                    <p className="text-navy-500 mb-6">{t('contact.form.success.desc')}</p>
                    <button
                      onClick={() => { setSubmitted(false); setForm(initialForm) }}
                      className="btn-secondary"
                    >
                      {t('contact.form.sendAnother')}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          {t('contact.form.name')} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder={t('contact.form.name.placeholder')}
                          className={`input-field ${errors.name ? 'border-red-400' : ''}`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          {t('contact.form.email')} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          placeholder={t('contact.form.email.placeholder')}
                          className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          {t('contact.form.phone')}
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                          placeholder={t('contact.form.phone.placeholder')}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          {t('contact.form.subject')} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={form.subject}
                          onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                          placeholder={t('contact.form.subject.placeholder')}
                          className={`input-field ${errors.subject ? 'border-red-400' : ''}`}
                        />
                        {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        {t('contact.form.message')} <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder={t('contact.form.message.placeholder')}
                        rows={5}
                        className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`}
                      />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>

                    {/* GDPR */}
                    <div className="bg-navy-50 rounded-lg p-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.gdprConsent}
                          onChange={e => setForm(f => ({ ...f, gdprConsent: e.target.checked }))}
                          className="mt-0.5 w-4 h-4 accent-gold-500 flex-shrink-0"
                        />
                        <span className="text-sm text-navy-600 leading-relaxed">
                          {t('contact.form.gdpr')}{' '}
                          <a href="#" className="text-gold-600 underline hover:text-gold-700">
                            {t('contact.form.gdpr.policy')}
                          </a>.
                          <span className="text-red-500 ml-1">*</span>
                        </span>
                      </label>
                      {errors.gdprConsent && <p className="text-red-500 text-xs mt-2 ml-7">{errors.gdprConsent}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full sm:w-auto disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          {t('contact.form.submitting')}
                        </span>
                      ) : t('contact.form.submit')}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              {/* Office Info */}
              <div className="bg-white rounded-2xl shadow-md border border-navy-100 p-6">
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-5">{t('contact.info.title')}</h3>
                <div className="space-y-5">
                  {INFO_ITEMS.map(item => (
                    <div key={item.label} className="flex gap-3">
                      <div className="w-9 h-9 bg-gold-50 rounded-lg flex items-center justify-center flex-shrink-0 text-gold-600">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-navy-500 uppercase tracking-wide mb-1">
                          {item.label}
                        </div>
                        {item.href ? (
                          <a href={item.href} className="text-sm text-navy-700 hover:text-gold-600 transition-colors font-medium">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-navy-700 whitespace-pre-line">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-white rounded-2xl shadow-md border border-navy-100 p-6">
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-4">{t('contact.info.hours')}</h3>
                <div className="space-y-2.5 text-sm">
                  {[
                    { text: t('contact.info.hours.weekdays'), active: true },
                    { text: t('contact.info.hours.saturday'), active: true },
                    { text: t('contact.info.hours.sunday'), active: false },
                  ].map(hour => (
                    <div key={hour.text} className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${hour.active ? 'bg-green-400' : 'bg-navy-200'}`} />
                      <span className={hour.active ? 'text-navy-700' : 'text-navy-400'}>{hour.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl shadow-md border border-navy-100 overflow-hidden">
                <div className="p-4 border-b border-navy-100">
                  <h3 className="font-serif font-bold text-navy-900 text-sm">{t('contact.map.title')}</h3>
                </div>
                {/* Google Maps embed placeholder */}
                <div className="bg-navy-100 aspect-video flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `
                      linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '30px 30px'
                  }} />
                  <div className="relative z-10 text-center">
                    <div className="text-4xl mb-2">📍</div>
                    <p className="text-navy-600 text-sm font-medium">Keizersgracht 452</p>
                    <p className="text-navy-400 text-xs">Amsterdam, Netherlands</p>
                    <a
                      href="https://maps.google.com/?q=Keizersgracht+452,Amsterdam"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-xs text-gold-600 hover:text-gold-700 underline"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                  <p className="absolute bottom-2 text-xs text-navy-400 italic">
                    Replace with Google Maps embed in production
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
