import type { Locale } from '../i18n/types'

const STORAGE_KEY = 'nova-lounge-bookings-v1'
export const BOOKINGS_STORAGE_KEY = STORAGE_KEY

const BOOKINGS_CHANGED = 'nova-bookings:changed'

/** Operating window: hourly slots from OPEN to CLOSE (inclusive), 24h strings */
const OPEN_HOUR = 12
const CLOSE_HOUR = 23
const MAX_DAYS_AHEAD = 60
const BUFFER_MS = 30 * 60 * 1000

export const ORDER_STATUSES = ['new', 'in_progress', 'completed', 'cancelled'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export type Booking = {
  id: string
  date: string
  time: string
  name: string
  phone: string
  createdAt: string
  locale: Locale
  status: OrderStatus
  email?: string
  notes?: string
  /** Optional amount in KZT for dashboard revenue */
  totalKzt?: number
  updatedAt?: string
}

function notifyBookingsChanged() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(BOOKINGS_CHANGED))
}

export function subscribeBookings(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener()
  }
  const onCustom = () => listener()
  window.addEventListener('storage', onStorage)
  window.addEventListener(BOOKINGS_CHANGED, onCustom)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(BOOKINGS_CHANGED, onCustom)
  }
}

function isOrderStatus(x: unknown): x is OrderStatus {
  return typeof x === 'string' && (ORDER_STATUSES as readonly string[]).includes(x)
}

function normalizeBooking(x: unknown): Booking | null {
  if (!x || typeof x !== 'object') return null
  const b = x as Record<string, unknown>
  if (
    typeof b.id !== 'string' ||
    typeof b.date !== 'string' ||
    typeof b.time !== 'string' ||
    typeof b.name !== 'string' ||
    typeof b.phone !== 'string' ||
    typeof b.createdAt !== 'string' ||
    (b.locale !== 'kk' && b.locale !== 'ru')
  ) {
    return null
  }
  const status: OrderStatus = isOrderStatus(b.status) ? b.status : 'new'
  const email = typeof b.email === 'string' ? b.email : undefined
  const notes = typeof b.notes === 'string' ? b.notes : undefined
  const totalKzt = typeof b.totalKzt === 'number' && Number.isFinite(b.totalKzt) ? b.totalKzt : undefined
  const updatedAt = typeof b.updatedAt === 'string' ? b.updatedAt : undefined
  return {
    id: b.id,
    date: b.date,
    time: b.time,
    name: b.name,
    phone: b.phone,
    createdAt: b.createdAt,
    locale: b.locale,
    status,
    email,
    notes,
    totalKzt,
    updatedAt,
  }
}

function readRaw(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.map(normalizeBooking).filter((x): x is Booking => x !== null)
  } catch {
    return []
  }
}

function writeAll(bookings: Booking[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  notifyBookingsChanged()
}

export function listBookings(): Booking[] {
  return readRaw()
}

/** Newest first */
export function listBookingsSorted(): Booking[] {
  return [...readRaw()].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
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

function slotIsTaken(dateISO: string, time: string, excludeId?: string): boolean {
  return listBookings().some(
    (b) =>
      b.date === dateISO &&
      b.time === time &&
      b.status !== 'cancelled' &&
      b.id !== excludeId,
  )
}

/** Slots still free for this day, excluding past times if day is today */
export function getAvailableSlots(dateISO: string): string[] {
  if (!isValidBookingDate(dateISO)) return []
  const taken = new Set(
    listBookings()
      .filter((b) => b.date === dateISO && b.status !== 'cancelled')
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

function newId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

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
    id: newId(),
    date: input.date,
    time: input.time,
    name,
    phone,
    createdAt: new Date().toISOString(),
    locale: input.locale,
    status: 'new',
  }

  const next = [...listBookings(), booking]
  writeAll(next)
  return { ok: true, booking }
}

export type AdminCreateResult =
  | { ok: true; booking: Booking }
  | {
      ok: false
      reason: 'slot_taken' | 'invalid_date' | 'invalid_time' | 'invalid_input' | 'not_found'
    }

/** Manual order entry; use force to allow overlapping non-cancelled slots */
export function adminCreateBooking(
  input: {
    date: string
    time: string
    name: string
    phone: string
    locale: Locale
    email?: string
    notes?: string
    status?: OrderStatus
    totalKzt?: number
  },
  opts?: { force?: boolean },
): AdminCreateResult {
  const name = input.name.trim()
  const phone = input.phone.trim()
  if (!name || !phone) return { ok: false, reason: 'invalid_input' }
  if (!isValidBookingDate(input.date)) return { ok: false, reason: 'invalid_date' }
  const slots = slotsForDay()
  if (!slots.includes(input.time)) return { ok: false, reason: 'invalid_time' }
  const force = opts?.force === true
  if (!force && slotIsTaken(input.date, input.time)) return { ok: false, reason: 'slot_taken' }

  const booking: Booking = {
    id: newId(),
    date: input.date,
    time: input.time,
    name,
    phone,
    createdAt: new Date().toISOString(),
    locale: input.locale,
    status: input.status ?? 'new',
    email: input.email?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
    totalKzt: typeof input.totalKzt === 'number' && Number.isFinite(input.totalKzt) ? input.totalKzt : undefined,
    updatedAt: new Date().toISOString(),
  }

  const next = [...listBookings(), booking]
  writeAll(next)
  return { ok: true, booking }
}

export function updateBooking(
  id: string,
  patch: Partial<
    Pick<
      Booking,
      | 'date'
      | 'time'
      | 'name'
      | 'phone'
      | 'locale'
      | 'status'
      | 'email'
      | 'notes'
      | 'totalKzt'
    >
  > & { forceSlot?: boolean },
): { ok: true } | { ok: false; reason: 'not_found' | 'invalid_date' | 'invalid_time' | 'slot_taken' | 'invalid_input' } {
  const all = listBookings()
  const idx = all.findIndex((b) => b.id === id)
  if (idx === -1) return { ok: false, reason: 'not_found' }

  const cur = all[idx]!
  const nextDate = patch.date ?? cur.date
  const nextTime = patch.time ?? cur.time
  if (!isValidBookingDate(nextDate)) return { ok: false, reason: 'invalid_date' }
  if (!slotsForDay().includes(nextTime)) return { ok: false, reason: 'invalid_time' }

  const force = patch.forceSlot === true
  if (!force && slotIsTaken(nextDate, nextTime, id)) return { ok: false, reason: 'slot_taken' }

  const name = patch.name !== undefined ? patch.name.trim() : cur.name
  const phone = patch.phone !== undefined ? patch.phone.trim() : cur.phone
  if (!name || !phone) return { ok: false, reason: 'invalid_input' }

  const updated: Booking = {
    ...cur,
    date: nextDate,
    time: nextTime,
    name,
    phone,
    locale: patch.locale ?? cur.locale,
    status: patch.status ?? cur.status,
    email: patch.email !== undefined ? patch.email.trim() || undefined : cur.email,
    notes: patch.notes !== undefined ? patch.notes.trim() || undefined : cur.notes,
    totalKzt:
      patch.totalKzt !== undefined
        ? Number.isFinite(patch.totalKzt)
          ? patch.totalKzt
          : cur.totalKzt
        : cur.totalKzt,
    updatedAt: new Date().toISOString(),
  }

  const copy = [...all]
  copy[idx] = updated
  writeAll(copy)
  return { ok: true }
}

export function deleteBooking(id: string): boolean {
  const all = listBookings()
  const next = all.filter((b) => b.id !== id)
  if (next.length === all.length) return false
  writeAll(next)
  return true
}
