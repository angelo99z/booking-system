export type Language = 'en' | 'fr'

export interface Service {
  id: string
  nameKey: string
  descriptionKey: string
  price: number
  duration: string
  icon: string
}

export interface TeamMember {
  id: string
  nameKey: string
  roleKey: string
  bioKey: string
  initials: string
  color: string
}

export interface TimeSlot {
  id: string
  time: string
  period: 'morning' | 'afternoon'
  available: boolean
}

export interface BookingFormData {
  name: string
  email: string
  phone: string
  service: string
  date: string
  timeSlot: string
  message: string
  gdprConsent: boolean
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  gdprConsent: boolean
}
