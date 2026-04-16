import type { TimeSlot } from '../types'

// Simulate some unavailable slots for realism
const UNAVAILABLE_IDS = new Set(['09:30', '11:00', '14:30'])

export function generateTimeSlots(dateStr: string): TimeSlot[] {
  // Use date to pseudo-randomly make some slots unavailable
  const seed = dateStr ? dateStr.split('-').reduce((a, b) => a + parseInt(b), 0) : 0
  const extraUnavailable = new Set([
    seed % 9 === 0 ? '09:00' : '',
    seed % 7 === 0 ? '10:00' : '',
    seed % 5 === 0 ? '15:00' : '',
    seed % 3 === 0 ? '16:00' : '',
  ])

  const allSlots: Array<{ time: string; period: 'morning' | 'afternoon' }> = [
    { time: '09:00', period: 'morning' },
    { time: '09:30', period: 'morning' },
    { time: '10:00', period: 'morning' },
    { time: '10:30', period: 'morning' },
    { time: '11:00', period: 'morning' },
    { time: '11:30', period: 'morning' },
    { time: '13:00', period: 'afternoon' },
    { time: '13:30', period: 'afternoon' },
    { time: '14:00', period: 'afternoon' },
    { time: '14:30', period: 'afternoon' },
    { time: '15:00', period: 'afternoon' },
    { time: '15:30', period: 'afternoon' },
    { time: '16:00', period: 'afternoon' },
    { time: '16:30', period: 'afternoon' },
  ]

  return allSlots.map(slot => ({
    id: slot.time,
    time: slot.time,
    period: slot.period,
    available: !UNAVAILABLE_IDS.has(slot.time) && !extraUnavailable.has(slot.time),
  }))
}
