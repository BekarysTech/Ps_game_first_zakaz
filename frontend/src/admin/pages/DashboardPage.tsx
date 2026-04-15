import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useBookings } from '../../hooks/useBookings'
import type { Booking, OrderStatus } from '../../lib/bookings'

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
    const d = new Date(iso)
    return d.toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  } catch {
    return iso
  }
}

export function DashboardPage() {
  const rows = useBookings()

  const stats = useMemo(() => {
    const total = rows.length
    const active = rows.filter((b) => b.status === 'new' || b.status === 'in_progress').length
    const completed = rows.filter((b) => b.status === 'completed').length
    const revenue = rows
      .filter((b) => b.status === 'completed' && typeof b.totalKzt === 'number')
      .reduce((sum, b) => sum + (b.totalKzt ?? 0), 0)
    return { total, active, completed, revenue }
  }, [rows])

  const recent = useMemo(() => rows.slice(0, 10), [rows])

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total orders" value={String(stats.total)} hint="All time" />
        <StatCard label="Active" value={String(stats.active)} hint="New + in progress" />
        <StatCard label="Completed" value={String(stats.completed)} hint="Done" />
        <StatCard
          label="Revenue (KZT)"
          value={stats.revenue > 0 ? stats.revenue.toLocaleString() : '—'}
          hint="Sum of completed orders with amount"
        />
      </div>

      <section className="rounded-2xl border border-white/[0.06] bg-zinc-900/40">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-white">Live activity</h2>
            <p className="text-xs text-zinc-500">Updates when orders change (same tab + other tabs)</p>
          </div>
          <Link
            to="/admin/orders"
            className="rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/[0.04]"
          >
            Manage orders
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-xs uppercase tracking-wide text-zinc-500">
                <th className="px-5 py-3 font-medium">When</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Slot</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-10 text-center text-zinc-500">
                    No orders yet. Public bookings appear here automatically.
                  </td>
                </tr>
              ) : (
                recent.map((b: Booking) => (
                  <tr key={b.id} className="border-b border-white/[0.04] last:border-0">
                    <td className="px-5 py-3 text-zinc-400">{formatWhen(b.createdAt)}</td>
                    <td className="px-5 py-3 text-white">
                      <div className="font-medium">{b.name}</div>
                      <div className="text-xs text-zinc-500">{b.phone}</div>
                    </td>
                    <td className="px-5 py-3 text-zinc-300">
                      {b.date} · {b.time}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${statusClass(b.status)}`}
                      >
                        {statusLabel(b.status)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint: string
}) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-white">{value}</p>
      <p className="mt-1 text-xs text-zinc-600">{hint}</p>
    </div>
  )
}
