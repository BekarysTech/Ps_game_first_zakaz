import type { Locale } from '../i18n/types'

const STORAGE_KEY = 'nova-lounge-bookings-v1'

/** Operating window: hourly slots from OPEN to CLOSE (inclusive), 24h strings */
const OPEN_HOUR = 12
const CLOSE_HOUR = 23
const MAX_DAYS_AHEAD = 60
const BUFFER_MS = 30 * 60 * 1000

export type Booking = {
  id: string
  date: string
  time: string
  name: string
  phone: string
  createdAt: string
  locale: Locale
}

function readRaw(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isBooking)
  } catch {
    return []
  }
}

function isBooking(x: unknown): x is Booking {
  if (!x || typeof x !== 'object') return false
  const b = x as Record<string, unknown>
  return (
    typeof b.id === 'string' &&
    typeof b.date === 'string' &&
    typeof b.time === 'string' &&
    typeof b.name === 'string' &&
    typeof b.phone === 'string' &&
    typeof b.createdAt === 'string' &&
    (b.locale === 'kk' || b.locale === 'ru')
  )
}

function writeAll(bookings: Booking[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

export function listBookings(): Booking[] {
  return readRaw()
}

/** All nominal slots for a calendar day (HH:mm), independent of availability */
export function slotsForDay(): string[] {
  const out: string[] = []
  for (let h = OPEN_HOUR; h <= CLOSE_HOUR; h++) {
    out.push(`${String(h).padStart(2, '0')}:00`)
  }
  return out
}

function todayISO(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parseISODate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return null
  const y = Number(m[1])
  const mo = Number(m[2]) - 1
  const d = Number(m[3])
  const dt = new Date(y, mo, d)
  if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d) return null
  return dt
}

export function minBookingDate(): string {
  return todayISO()
}

export function maxBookingDate(): string {
  const d = new Date()
  d.setDate(d.getDate() + MAX_DAYS_AHEAD)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function isValidBookingDate(iso: string): boolean {
  const t = parseISODate(iso)
  if (!t) return false
  const min = parseISODate(minBookingDate())!
  const max = parseISODate(maxBookingDate())!
  return t >= min && t <= max
}

/** Slots still free for this day, excluding past times if day is today */
export function getAvailableSlots(dateISO: string): string[] {
  if (!isValidBookingDate(dateISO)) return []
  const taken = new Set(
    listBookings()
      .filter((b) => b.date === dateISO)
      .map((b) => b.time),
  )
  const all = slotsForDay()
  const today = todayISO()
  const now = Date.now()

  return all.filter((slot) => {
    if (taken.has(slot)) return false
    if (dateISO === today) {
      const [hh, mm] = slot.split(':').map(Number)
      const slotStart = new Date()
      slotStart.setHours(hh, mm, 0, 0)
      return slotStart.getTime() > now + BUFFER_MS
    }
    return true
  })
}

export function isSlotAvailable(dateISO: string, time: string): boolean {
  return getAvailableSlots(dateISO).includes(time)
}

export type CreateBookingResult =
  | { ok: true; booking: Booking }
  | { ok: false; reason: 'slot_taken' | 'invalid_date' | 'invalid_time' | 'invalid_input' }

export function createBooking(input: {
  date: string
  time: string
  name: string
  phone: string
  locale: Locale
}): CreateBookingResult {
  const name = input.name.trim()
  const phone = input.phone.trim()
  if (!name || !phone) return { ok: false, reason: 'invalid_input' }
  if (!isValidBookingDate(input.date)) return { ok: false, reason: 'invalid_date' }
  const slots = slotsForDay()
  if (!slots.includes(input.time)) return { ok: false, reason: 'invalid_time' }
  if (!isSlotAvailable(input.date, input.time)) return { ok: false, reason: 'slot_taken' }

  const booking: Booking = {
    id:
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    date: input.date,
    time: input.time,
    name,
    phone,
    createdAt: new Date().toISOString(),
    locale: input.locale,
  }

  const next = [...listBookings(), booking]
  writeAll(next)
  return { ok: true, booking }
}
