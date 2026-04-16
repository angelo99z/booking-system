import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import ServiceCard from '../components/ServiceCard'
import { SERVICES } from '../data/services'

const TRUST_BADGES = [
  { key: 'certified', icon: '⚖️' },
  { key: 'experience', icon: '🏛️' },
  { key: 'clients', icon: '👥' },
  { key: 'confidential', icon: '🔒' },
  { key: 'satisfaction', icon: '⭐' },
  { key: 'available', icon: '⚡' },
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 60px,
              rgba(255,255,255,0.1) 60px,
              rgba(255,255,255,0.1) 61px
            )`
          }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-navy-900/50 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-navy-800/60 border border-gold-500/30 text-gold-400 text-xs font-semibold px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse" />
              {t('home.hero.badge')}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              {t('home.hero.title').split('\n').map((line, i) => (
                <span key={i}>
                  {i === 1 ? <span className="text-gold-400">{line}</span> : line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>

            <p className="text-navy-300 text-lg leading-relaxed mb-10 max-w-xl">
              {t('home.hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="btn-primary text-base px-8 py-3.5">
                {t('home.hero.cta')}
              </Link>
              <Link to="/services" className="btn-outline-white text-base px-8 py-3.5">
                {t('home.hero.learnMore')}
              </Link>
            </div>

            {/* Stats row */}
            <div className="mt-14 flex flex-wrap gap-8">
              {[
                { value: '20+', label: 'Years' },
                { value: '500+', label: 'Clients' },
                { value: '98%', label: 'Satisfaction' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-gold-400 font-serif">{stat.value}</div>
                  <div className="text-navy-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">{t('home.services.title')}</h2>
            <p className="section-subheading mx-auto">{t('home.services.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="btn-secondary">
              {t('home.services.viewAll')}
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">{t('home.trust.title')}</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {TRUST_BADGES.map(badge => (
              <div key={badge.key} className="card text-center hover:border-gold-300 group transition-all duration-300">
                <div className="text-4xl mb-4">{badge.icon}</div>
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-2 group-hover:text-gold-600 transition-colors">
                  {t(`home.trust.${badge.key}`)}
                </h3>
                <p className="text-navy-500 text-sm leading-relaxed">
                  {t(`home.trust.${badge.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-gold-400 text-4xl mb-6">⚖️</div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            {t('home.cta.title')}
          </h2>
          <p className="text-navy-300 text-lg mb-10">
            {t('home.cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/booking" className="btn-primary text-base px-8 py-3.5">
              {t('home.cta.button')}
            </Link>
            <Link to="/contact" className="btn-outline-white text-base px-8 py-3.5">
              {t('home.cta.contact')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
