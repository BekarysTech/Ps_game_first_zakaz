import { useState } from 'react'
import { useBookings } from '../../hooks/useBookings'
import type { Booking, OrderStatus } from '../../lib/bookings'
import { deleteBooking } from '../../lib/bookings'
import { OrderModal } from '../components/OrderModal'

function statusLabel(s: OrderStatus) {
  const map: Record<OrderStatus, string> = {
    new: 'New',
    in_progress: 'In progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
  }
  return map[s]
}

function statusClass(s: OrderStatus) {
  const map: Record<OrderStatus, string> = {
    new: 'bg-sky-500/15 text-sky-300 ring-sky-500/25',
    in_progress: 'bg-amber-500/15 text-amber-200 ring-amber-500/25',
    completed: 'bg-emerald-500/15 text-emerald-200 ring-emerald-500/25',
    cancelled: 'bg-zinc-500/20 text-zinc-400 ring-zinc-500/20',
  }
  return map[s]
}

function formatWhen(iso: string) {
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })
  } catch {
    return iso
  }
}

export function OrdersPage() {
  const rows = useBookings()

  const [modal, setModal] = useState<
    { type: 'create' } | { type: 'edit'; booking: Booking } | null
  >(null)
  const [pendingDelete, setPendingDelete] = useState<Booking | null>(null)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">All orders</h2>
          <p className="text-sm text-zinc-500">
            {rows.length} total · updates live when data changes
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModal({ type: 'create' })}
          className="rounded-xl bg-emerald-500/90 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
        >
          + Add order
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-zinc-900/40">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-xs uppercase tracking-wide text-zinc-500">
                <th className="px-4 py-3 font-medium">Created</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Slot</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-zinc-500">
                    No orders. Add one or wait for public bookings.
                  </td>
                </tr>
              ) : (
                rows.map((b) => (
                  <tr key={b.id} className="border-b border-white/[0.04] last:border-0">
                    <td className="px-4 py-3 align-top text-zinc-400">{formatWhen(b.createdAt)}</td>
                    <td className="px-4 py-3 align-top">
                      <div className="font-medium text-white">{b.name}</div>
                      <div className="text-xs text-zinc-500">{b.phone}</div>
                      {b.email && <div className="text-xs text-zinc-600">{b.email}</div>}
                    </td>
                    <td className="px-4 py-3 align-top text-zinc-300">
                      {b.date}
                      <span className="text-zinc-600"> · </span>
                      {b.time}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${statusClass(b.status)}`}
                      >
                        {statusLabel(b.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-top text-right">
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'edit', booking: b })}
                        className="mr-2 rounded-lg border border-white/[0.08] px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/[0.04]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(b)}
                        className="rounded-lg border border-red-500/25 px-2.5 py-1 text-xs text-red-300 hover:bg-red-500/10"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <OrderModal mode={modal} onClose={() => setModal(null)} />

      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/[0.08] bg-zinc-900 p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-white">Delete order?</h3>
            <p className="mt-2 text-sm text-zinc-400">
              This removes the booking for <span className="text-white">{pendingDelete.name}</span>{' '}
              on {pendingDelete.date} {pendingDelete.time}.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border border-white/[0.08] px-4 py-2 text-sm text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteBooking(pendingDelete.id)
                  setPendingDelete(null)
                }}
                className="rounded-xl bg-red-500/90 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
