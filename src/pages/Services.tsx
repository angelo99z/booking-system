import { useLanguage } from '../context/LanguageContext'
import ServiceCard from '../components/ServiceCard'
import { SERVICES } from '../data/services'

const STEPS = [
  { num: '01', stepKey: 'services.howItWorks.step1', descKey: 'services.howItWorks.step1.desc', icon: '🔍' },
  { num: '02', stepKey: 'services.howItWorks.step2', descKey: 'services.howItWorks.step2.desc', icon: '📅' },
  { num: '03', stepKey: 'services.howItWorks.step3', descKey: 'services.howItWorks.step3.desc', icon: '💬' },
  { num: '04', stepKey: 'services.howItWorks.step4', descKey: 'services.howItWorks.step4.desc', icon: '✅' },
]

export default function Services() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Page Header */}
      <section className="bg-navy-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('services.title')}</h1>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">{t('services.subtitle')}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {SERVICES.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading">{t('services.howItWorks.title')}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, idx) => (
              <div key={step.num} className="relative">
                {/* Connector line */}
                {idx < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gold-200 -ml-4 z-0" style={{ width: 'calc(100% - 2rem)' }} />
                )}

                <div className="relative z-10 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white border-2 border-gold-400 rounded-full text-2xl mb-5 shadow-sm">
                    {step.icon}
                  </div>
                  <div className="text-xs font-bold text-gold-600 uppercase tracking-widest mb-2">{step.num}</div>
                  <h3 className="font-serif font-bold text-navy-900 text-lg mb-2">{t(step.stepKey)}</h3>
                  <p className="text-navy-500 text-sm leading-relaxed">{t(step.descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
