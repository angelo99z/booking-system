import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import Calendar from '../components/Calendar'
import TimeSlotPicker from '../components/TimeSlotPicker'
import { SERVICES } from '../data/services'
import { generateTimeSlots } from '../data/timeSlots'
import type { BookingFormData } from '../types'

type Step = 1 | 2 | 3 | 4

const STEPS_KEYS = ['booking.step1', 'booking.step2', 'booking.step3', 'booking.step4']

const initialForm: BookingFormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  timeSlot: '',
  message: '',
  gdprConsent: false,
}

export default function Booking() {
  const { t } = useLanguage()
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState<BookingFormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Pre-select service from URL
  useEffect(() => {
    const serviceParam = searchParams.get('service')
    if (serviceParam) {
      setForm(f => ({ ...f, service: serviceParam }))
    }
  }, [searchParams])

  const slots = generateTimeSlots(form.date)

  const selectedService = SERVICES.find(s => s.id === form.service)
  const selectedSlot = slots.find(s => s.id === form.timeSlot)

  const canProceedStep1 = !!form.service
  const canProceedStep2 = !!form.date
  const canProceedStep3 = !!form.timeSlot

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ''
    const [y, m, d] = dateStr.split('-')
    return new Date(parseInt(y), parseInt(m) - 1, parseInt(d)).toLocaleDateString('en-GB', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    })
  }

  const validate = () => {
    const e: Partial<Record<keyof BookingFormData, string>> = {}
    if (!form.name.trim()) e.name = t('common.required')
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('common.required')
    if (!form.phone.trim()) e.phone = t('common.required')
    if (!form.gdprConsent) e.gdprConsent = t('common.required')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 1200))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl border border-navy-100 p-10 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-serif font-bold text-navy-900 mb-3">{t('booking.confirm.title')}</h2>
          <p className="text-navy-500 mb-8">{t('booking.confirm.subtitle')}</p>

          <div className="bg-navy-50 rounded-xl p-5 text-left space-y-3 mb-8">
            <h3 className="font-semibold text-navy-900 mb-4">{t('booking.confirm.summary')}</h3>
            {[
              { label: t('booking.confirm.service'), value: selectedService ? t(selectedService.nameKey) : form.service },
              { label: t('booking.confirm.date'), value: formatDate(form.date) },
              { label: t('booking.confirm.time'), value: form.timeSlot },
              { label: t('booking.confirm.name'), value: form.name },
              { label: t('booking.confirm.email'), value: form.email },
            ].map(row => (
              <div key={row.label} className="flex justify-between text-sm">
                <span className="text-navy-500">{row.label}</span>
                <span className="font-medium text-navy-900 text-right ml-4">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => { setSubmitted(false); setForm(initialForm); setStep(1) }}
              className="btn-secondary flex-1"
            >
              {t('booking.confirm.newBooking')}
            </button>
            <Link to="/" className="btn-primary flex-1">
              {t('booking.confirm.home')}
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-navy-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('booking.title')}</h1>
          <p className="text-navy-300 text-lg max-w-xl mx-auto">{t('booking.subtitle')}</p>
        </div>
      </section>

      <section className="py-14 bg-navy-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress steps */}
          <div className="flex items-center justify-between mb-10">
            {STEPS_KEYS.map((key, idx) => {
              const stepNum = (idx + 1) as Step
              const isActive = step === stepNum
              const isDone = step > stepNum
              return (
                <div key={key} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                      isDone ? 'bg-green-500 text-white' : isActive ? 'bg-gold-500 text-navy-950' : 'bg-white border-2 border-navy-200 text-navy-400'
                    }`}>
                      {isDone ? (
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : stepNum}
                    </div>
                    <span className={`mt-1.5 text-xs font-medium hidden sm:block ${isActive ? 'text-gold-600' : isDone ? 'text-green-600' : 'text-navy-400'}`}>
                      {t(key)}
                    </span>
                  </div>
                  {idx < STEPS_KEYS.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 transition-colors ${isDone ? 'bg-green-400' : 'bg-navy-200'}`} />
                  )}
                </div>
              )
            })}
          </div>

          <div className="bg-white rounded-2xl shadow-md border border-navy-100 p-6 md:p-8">
            {/* Step 1: Service */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-serif font-bold text-navy-900 mb-6">{t('booking.step1')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map(service => (
                    <button
                      key={service.id}
                      onClick={() => setForm(f => ({ ...f, service: service.id }))}
                      className={`p-4 rounded-xl border-2 text-left transition-all duration-200 hover:border-gold-400 ${
                        form.service === service.id
                          ? 'border-gold-500 bg-gold-50 shadow-sm'
                          : 'border-navy-200 hover:bg-navy-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{service.icon}</span>
                        <div>
                          <div className="font-semibold text-navy-900">{t(service.nameKey)}</div>
                          <div className="text-gold-600 font-bold text-sm mt-0.5">€{service.price}{t('services.perHour')}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    disabled={!canProceedStep1}
                    className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-serif font-bold text-navy-900 mb-2">{t('booking.calendar.title')}</h2>
                <p className="text-sm text-navy-500 mb-6">{t('booking.calendar.subtitle')}</p>
                <Calendar
                  selectedDate={form.date}
                  onDateSelect={date => setForm(f => ({ ...f, date, timeSlot: '' }))}
                />

                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(1)} className="btn-secondary">
                    ← Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!canProceedStep2}
                    className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Time slot */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-serif font-bold text-navy-900 mb-6">{t('booking.slots.title')}</h2>

                {form.date ? (
                  <TimeSlotPicker
                    slots={slots}
                    selectedSlot={form.timeSlot}
                    onSlotSelect={slotId => setForm(f => ({ ...f, timeSlot: slotId }))}
                  />
                ) : (
                  <p className="text-navy-400 text-sm">Please select a date first.</p>
                )}

                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(2)} className="btn-secondary">
                    ← Back
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    disabled={!canProceedStep3}
                    className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Contact form */}
            {step === 4 && (
              <div>
                <h2 className="text-xl font-serif font-bold text-navy-900 mb-2">{t('booking.form.title')}</h2>

                {/* Summary bar */}
                <div className="bg-navy-50 rounded-lg p-4 mb-6 text-sm space-y-1.5">
                  {selectedService && (
                    <div className="flex justify-between">
                      <span className="text-navy-500">{t('booking.confirm.service')}</span>
                      <span className="font-medium text-navy-900">{t(selectedService.nameKey)} — <span className="text-gold-600">€{selectedService.price}/hr</span></span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-navy-500">{t('booking.confirm.date')}</span>
                    <span className="font-medium text-navy-900">{formatDate(form.date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">{t('booking.confirm.time')}</span>
                    <span className="font-medium text-navy-900">{selectedSlot?.time ?? form.timeSlot}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        {t('booking.form.name')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        placeholder={t('booking.form.name.placeholder')}
                        className={`input-field ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        {t('booking.form.email')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder={t('booking.form.email.placeholder')}
                        className={`input-field ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {t('booking.form.phone')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder={t('booking.form.phone.placeholder')}
                      className={`input-field ${errors.phone ? 'border-red-400 focus:ring-red-400' : ''}`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {t('booking.form.message')}
                    </label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder={t('booking.form.message.placeholder')}
                      rows={4}
                      className="input-field resize-none"
                    />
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
                        {t('booking.form.gdpr')}{' '}
                        <a href="#" className="text-gold-600 underline hover:text-gold-700">
                          {t('booking.form.gdpr.policy')}
                        </a>.
                        <span className="text-red-500 ml-1">*</span>
                      </span>
                    </label>
                    {errors.gdprConsent && <p className="text-red-500 text-xs mt-2 ml-7">{t('common.required')}</p>}
                  </div>

                  <div className="flex justify-between pt-2">
                    <button type="button" onClick={() => setStep(3)} className="btn-secondary">
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary min-w-[160px] disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          {t('booking.form.submitting')}
                        </span>
                      ) : t('booking.form.submit')}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
