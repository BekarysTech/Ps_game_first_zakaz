import { type FormEvent, useEffect, useState } from 'react'
import type { Booking, OrderStatus } from '../../lib/bookings'
import {
  ORDER_STATUSES,
  adminCreateBooking,
  maxBookingDate,
  minBookingDate,
  slotsForDay,
  updateBooking,
} from '../../lib/bookings'
import type { Locale } from '../../i18n/types'

type Mode = { type: 'create' } | { type: 'edit'; booking: Booking }

export function OrderModal({
  mode,
  onClose,
}: {
  mode: Mode | null
  onClose: () => void
}) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [locale, setLocale] = useState<Locale>('kk')
  const [status, setStatus] = useState<OrderStatus>('new')
  const [notes, setNotes] = useState('')
  const [totalKzt, setTotalKzt] = useState('')
  const [forceSlot, setForceSlot] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!mode) return
    if (mode.type === 'create') {
      setDate(minBookingDate())
      setTime(slotsForDay()[0] ?? '12:00')
      setName('')
      setPhone('')
      setEmail('')
      setLocale('kk')
      setStatus('new')
      setNotes('')
      setTotalKzt('')
      setForceSlot(false)
      setError(null)
      return
    }
    const b = mode.booking
    setDate(b.date)
    setTime(b.time)
    setName(b.name)
    setPhone(b.phone)
    setEmail(b.email ?? '')
    setLocale(b.locale)
    setStatus(b.status)
    setNotes(b.notes ?? '')
    setTotalKzt(b.totalKzt !== undefined ? String(b.totalKzt) : '')
    setForceSlot(false)
    setError(null)
  }, [mode])

  if (!mode) return null

  const activeMode = mode
  const slots = slotsForDay()

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    const totalParsed = totalKzt.trim() === '' ? undefined : Number(totalKzt.replace(',', '.'))
    if (totalParsed !== undefined && (Number.isNaN(totalParsed) || totalParsed < 0)) {
      setError('Invalid amount')
      return
    }

    if (activeMode.type === 'create') {
      const res = adminCreateBooking(
        {
          date,
          time,
          name,
          phone,
          locale,
          email: email.trim() || undefined,
          notes: notes.trim() || undefined,
          status,
          totalKzt: totalParsed,
        },
        { force: forceSlot },
      )
      if (!res.ok) {
        const msg =
          res.reason === 'slot_taken'
            ? 'Slot already taken — enable “Force slot” or pick another time.'
            : 'Could not create order.'
        setError(msg)
        return
      }
      onClose()
      return
    }

    const res = updateBooking(activeMode.booking.id, {
      date,
      time,
      name,
      phone,
      locale,
      status,
      email: email.trim() || undefined,
      notes: notes.trim() || undefined,
      totalKzt: totalParsed,
      forceSlot,
    })
    if (!res.ok) {
      const msg =
        res.reason === 'slot_taken'
          ? 'Slot conflict — enable “Force slot” or change time.'
          : res.reason === 'invalid_input'
            ? 'Name and phone are required.'
            : 'Could not update order.'
      setError(msg)
      return
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.08] bg-zinc-900 p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {activeMode.type === 'create' ? 'New order' : 'Edit order'}
            </h2>
            <p className="text-xs text-zinc-500">Stored in browser (local) — sync API later.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-zinc-400 hover:bg-white/[0.06] hover:text-white"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block text-zinc-400">Date</span>
              <input
                type="date"
                required
                min={minBookingDate()}
                max={maxBookingDate()}
                className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-zinc-400">Time</span>
              <select
                required
                className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              >
                {slots.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block text-sm">
            <span className="mb-1 block text-zinc-400">Name</span>
            <input
              required
              className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-zinc-400">Phone</span>
            <input
              required
              className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-zinc-400">Email (optional)</span>
            <input
              type="email"
              className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block text-zinc-400">Locale</span>
              <select
                className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
              >
                <option value="kk">Kazakh</option>
                <option value="ru">Russian</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-zinc-400">Status</span>
              <select
                className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
                value={status}
                onChange={(e) => setStatus(e.target.value as OrderStatus)}
              >
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block text-sm">
            <span className="mb-1 block text-zinc-400">Notes</span>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-zinc-400">Amount (KZT, optional)</span>
            <input
              inputMode="decimal"
              className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-3 py-2 text-white"
              value={totalKzt}
              onChange={(e) => setTotalKzt(e.target.value)}
              placeholder="e.g. 15000"
            />
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={forceSlot}
              onChange={(e) => setForceSlot(e.target.checked)}
              className="rounded border-white/20 bg-black/40"
            />
            Force slot (allow overlap / admin override)
          </label>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/[0.08] px-4 py-2 text-sm text-zinc-300 hover:bg-white/[0.04]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-emerald-500/90 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
