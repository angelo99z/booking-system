import { useLanguage } from '../context/LanguageContext'
import type { TimeSlot } from '../types'

interface Props {
  slots: TimeSlot[]
  selectedSlot: string
  onSlotSelect: (slotId: string) => void
}

export default function TimeSlotPicker({ slots, selectedSlot, onSlotSelect }: Props) {
  const { t } = useLanguage()

  const morning = slots.filter(s => s.period === 'morning')
  const afternoon = slots.filter(s => s.period === 'afternoon')

  const SlotButton = ({ slot }: { slot: TimeSlot }) => (
    <button
      onClick={() => slot.available && onSlotSelect(slot.id)}
      disabled={!slot.available}
      className={`
        px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 border
        ${slot.id === selectedSlot
          ? 'bg-gold-500 border-gold-500 text-navy-950 shadow-md font-semibold'
          : slot.available
            ? 'border-navy-200 text-navy-700 hover:border-gold-400 hover:bg-gold-50 cursor-pointer'
            : 'border-navy-100 text-navy-300 bg-navy-50 cursor-not-allowed line-through'
        }
      `}
    >
      {slot.time}
      {!slot.available && (
        <span className="block text-xs font-normal mt-0.5">{t('booking.slots.unavailable')}</span>
      )}
    </button>
  )

  return (
    <div className="space-y-5">
      {morning.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-navy-700 mb-2 flex items-center gap-2">
            <span className="text-base">☀️</span>
            {t('booking.slots.morning')}
          </h4>
          <div className="flex flex-wrap gap-2">
            {morning.map(slot => <SlotButton key={slot.id} slot={slot} />)}
          </div>
        </div>
      )}

      {afternoon.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-navy-700 mb-2 flex items-center gap-2">
            <span className="text-base">🌤️</span>
            {t('booking.slots.afternoon')}
          </h4>
          <div className="flex flex-wrap gap-2">
            {afternoon.map(slot => <SlotButton key={slot.id} slot={slot} />)}
          </div>
        </div>
      )}
    </div>
  )
}
