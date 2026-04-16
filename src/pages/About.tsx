import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { TEAM } from '../data/team'

const VALUES = [
  { key: 'integrity', icon: '⚖️' },
  { key: 'excellence', icon: '🏆' },
  { key: 'client', icon: '🤝' },
  { key: 'innovation', icon: '💡' },
]

export default function About() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Header */}
      <section className="bg-navy-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('about.title')}</h1>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">{t('about.subtitle')}</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="section-heading mb-6">{t('about.story.title')}</h2>
              <div className="space-y-5 text-navy-600 leading-relaxed">
                <p>{t('about.story.p1')}</p>
                <p>{t('about.story.p2')}</p>
                <p>{t('about.story.p3')}</p>
              </div>
              <div className="mt-8">
                <Link to="/booking" className="btn-primary">{t('common.bookNow')}</Link>
              </div>
            </div>

            {/* Visual placeholder */}
            <div className="relative">
              <div className="bg-navy-950 rounded-2xl aspect-[4/3] flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 30px,
                    rgba(255,255,255,0.2) 30px,
                    rgba(255,255,255,0.2) 31px
                  )`
                }} />
                <div className="relative z-10 text-center">
                  <div className="text-7xl mb-4">🏛️</div>
                  <div className="text-white font-serif text-2xl font-bold">
                    Lex<span className="text-gold-400">Book</span>
                  </div>
                  <div className="text-navy-400 text-sm mt-2">Est. 2003 · Amsterdam</div>
                </div>
              </div>

              {/* Stats card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg border border-navy-100 p-5 grid grid-cols-3 gap-5 text-center">
                {[
                  { value: '20+', label: 'Years' },
                  { value: '500+', label: 'Clients' },
                  { value: '98%', label: 'Satisfaction' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="text-xl font-bold text-gold-600 font-serif">{stat.value}</div>
                    <div className="text-navy-400 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">{t('about.values.title')}</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(v => (
              <div key={v.key} className="card text-center hover:border-gold-300 group transition-all duration-300">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-2 group-hover:text-gold-600 transition-colors">
                  {t(`about.values.${v.key}`)}
                </h3>
                <p className="text-navy-500 text-sm leading-relaxed">
                  {t(`about.values.${v.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">{t('about.team.title')}</h2>
            <p className="section-subheading mx-auto">{t('about.team.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map(member => (
              <div key={member.id} className="card hover:border-gold-300 transition-all duration-300 group">
                {/* Avatar */}
                <div className={`w-24 h-24 ${member.color} rounded-full flex items-center justify-center mx-auto mb-5 shadow-md group-hover:shadow-lg transition-shadow`}>
                  <span className="text-white font-serif font-bold text-2xl tracking-wide">
                    {member.initials}
                  </span>
                </div>

                {/* Photo placeholder label */}
                <div className="text-center mb-4">
                  <h3 className="font-serif font-bold text-navy-900 text-lg">{t(member.nameKey)}</h3>
                  <p className="text-gold-600 font-medium text-sm mt-1">{t(member.roleKey)}</p>
                </div>

                <div className="h-px bg-navy-100 mb-4" />

                <p className="text-navy-500 text-sm leading-relaxed text-center">
                  {t(member.bioKey)}
                </p>

                <div className="mt-5 flex justify-center gap-2">
                  <a href="#" className="w-8 h-8 bg-navy-50 hover:bg-navy-100 rounded-md flex items-center justify-center transition-colors" aria-label="LinkedIn">
                    <svg className="w-4 h-4 text-navy-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                  </a>
                  <a href="#" className="w-8 h-8 bg-navy-50 hover:bg-navy-100 rounded-md flex items-center justify-center transition-colors" aria-label="Email">
                    <svg className="w-4 h-4 text-navy-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-900 text-white text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">{t('home.cta.title')}</h2>
          <p className="text-navy-300 mb-8">{t('home.cta.subtitle')}</p>
          <Link to="/booking" className="btn-primary">{t('home.cta.button')}</Link>
        </div>
      </section>
    </div>
  )
}
