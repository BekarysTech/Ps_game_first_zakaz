import { useMemo, useState, type FormEvent } from 'react'
import { useI18n } from '../i18n/useI18n'
import {
  createBooking,
  getAvailableSlots,
  maxBookingDate,
  minBookingDate,
} from '../lib/bookings'

export function BookingPanel() {
  const { t, locale } = useI18n()
  const [date, setDate] = useState(() => minBookingDate())
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const available = useMemo(() => getAvailableSlots(date), [date])
  const selectedTime = time && available.includes(time) ? time : ''

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFormError(null)
    setSuccess(false)

    if (!date) {
      setFormError(t('booking.pickDateFirst'))
      return
    }
    if (!selectedTime) {
      setFormError(available.length === 0 ? t('booking.noSlots') : t('booking.pickTime'))
      return
    }

    const result = createBooking({
      date,
      time: selectedTime,
      name,
      phone,
      locale,
    })

    if (result.ok) {
      setSuccess(true)
      setName('')
      setPhone('')
      setTime('')
      return
    }

    if (result.reason === 'slot_taken') setFormError(t('booking.errSlotTaken'))
    else if (result.reason === 'invalid_input') setFormError(t('booking.errInvalid'))
    else setFormError(t('booking.errGeneric'))
  }

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-lg text-left">
      <div className="pointer-events-none absolute -inset-px rounded-[1.75rem] bg-gradient-to-br from-[#39ff14]/35 via-[#39ff14]/10 to-transparent opacity-90" />
      <div className="glass-panel relative overflow-hidden rounded-[1.75rem] border border-[#39ff14]/35 p-6 shadow-[0_0_40px_rgba(57,255,20,0.12)] md:p-8">
        <div className="mb-6 border-b border-white/[0.06] pb-6">
          <h2 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
            {t('booking.title')}
          </h2>
          <p className="mt-2 text-sm text-white/55">{t('booking.subtitle')}</p>
        </div>

        <div className="space-y-5">
          <label className="block text-sm">
            <span className="mb-2 block text-white/60">{t('booking.dateLabel')}</span>
            <input
              type="date"
              value={date}
              min={minBookingDate()}
              max={maxBookingDate()}
              onChange={(e) => {
                setDate(e.target.value)
                setTime('')
                setSuccess(false)
              }}
              required
              className="w-full rounded-xl border border-white/[0.1] bg-black/50 px-4 py-3 text-white outline-none transition focus:border-[#39ff14]/55 focus:shadow-[0_0_0_3px_rgba(57,255,20,0.12)]"
            />
          </label>

          <div>
            <span className="mb-2 block text-sm text-white/60">{t('booking.timeLabel')}</span>
            {available.length === 0 ? (
              <p className="text-sm text-amber-400/90">{t('booking.noSlots')}</p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {available.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setTime(slot)
                      setSuccess(false)
                    }}
                    className={`rounded-xl border px-2 py-2.5 text-center text-sm font-medium transition ${
                      selectedTime === slot
                        ? 'border-[#39ff14]/60 bg-[#39ff14]/15 text-[#39ff14] shadow-[0_0_20px_rgba(57,255,20,0.2)]'
                        : 'border-white/[0.08] bg-black/35 text-white/80 hover:border-[#39ff14]/35'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>

          <label className="block text-sm">
            <span className="mb-2 block text-white/60">{t('booking.nameLabel')}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
              className="w-full rounded-xl border border-white/[0.1] bg-black/50 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#39ff14]/55 focus:shadow-[0_0_0_3px_rgba(57,255,20,0.12)]"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-2 block text-white/60">{t('booking.phoneLabel')}</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              autoComplete="tel"
              required
              className="w-full rounded-xl border border-white/[0.1] bg-black/50 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#39ff14]/55 focus:shadow-[0_0_0_3px_rgba(57,255,20,0.12)]"
            />
          </label>

          {formError && <p className="text-sm text-red-400/95">{formError}</p>}
          {success && <p className="text-sm text-[#39ff14]/95">{t('booking.success')}</p>}

          <button type="submit" className="btn-neon w-full justify-center sm:w-auto">
            {t('booking.submit')}
          </button>
        </div>
      </div>
    </form>
  )
}
