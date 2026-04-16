import type { Service } from '../types'

export const SERVICES: Service[] = [
  {
    id: 'business-law',
    nameKey: 'service.businessLaw.name',
    descriptionKey: 'service.businessLaw.desc',
    price: 150,
    duration: '60 min',
    icon: '🏢',
  },
  {
    id: 'contract-review',
    nameKey: 'service.contractReview.name',
    descriptionKey: 'service.contractReview.desc',
    price: 200,
    duration: '60 min',
    icon: '📄',
  },
  {
    id: 'employment-law',
    nameKey: 'service.employmentLaw.name',
    descriptionKey: 'service.employmentLaw.desc',
    price: 130,
    duration: '60 min',
    icon: '👔',
  },
  {
    id: 'ip-patents',
    nameKey: 'service.ipPatents.name',
    descriptionKey: 'service.ipPatents.desc',
    price: 180,
    duration: '60 min',
    icon: '💡',
  },
]
