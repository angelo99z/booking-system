import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import type { Service } from '../types'

interface Props {
  service: Service
  showBooking?: boolean
}

export default function ServiceCard({ service, showBooking = true }: Props) {
  const { t } = useLanguage()

  return (
    <div className="card flex flex-col h-full group hover:border-gold-300 transition-all duration-300">
      <div className="w-12 h-12 bg-navy-50 group-hover:bg-gold-50 rounded-lg flex items-center justify-center mb-5 transition-colors duration-300">
        <span className="text-2xl">{service.icon}</span>
      </div>

      <h3 className="text-xl font-serif font-bold text-navy-900 mb-2">
        {t(service.nameKey)}
      </h3>

      <p className="text-navy-600 text-sm leading-relaxed flex-grow mb-5">
        {t(service.descriptionKey)}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-navy-100">
        <div>
          <span className="text-2xl font-bold text-navy-900">€{service.price}</span>
          <span className="text-navy-500 text-sm">{t('services.perHour')}</span>
        </div>

        {showBooking && (
          <Link
            to={`/booking?service=${service.id}`}
            className="btn-primary text-sm py-2 px-4"
          >
            {t('services.book')}
          </Link>
        )}
      </div>
    </div>
  )
}
