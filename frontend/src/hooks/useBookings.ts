import { useEffect, useState } from 'react'
import type { Booking } from '../lib/bookings'
import { listBookingsSorted, subscribeBookings } from '../lib/bookings'

export function useBookings(): Booking[] {
  const [rows, setRows] = useState<Booking[]>(() => listBookingsSorted())

  useEffect(() => {
    setRows(listBookingsSorted())
    return subscribeBookings(() => setRows(listBookingsSorted()))
  }, [])

  return rows
}
