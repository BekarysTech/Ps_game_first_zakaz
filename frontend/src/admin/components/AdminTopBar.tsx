import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getAdminSession, logoutAdmin } from '../auth'

const titles: Record<string, string> = {
  '/admin/dashboard': 'Dashboard',
  '/admin/orders': 'Orders',
  '/admin/users': 'Users',
  '/admin/settings': 'Settings',
}

export function AdminTopBar() {
  const location = useLocation()
  const session = useMemo(() => getAdminSession(), [location.pathname])
  const title = titles[location.pathname] ?? 'Admin'

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] bg-zinc-950/90 px-6 backdrop-blur-xl md:px-8">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Overview</p>
        <h1 className="truncate text-lg font-semibold text-white">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        {session && (
          <span className="hidden text-sm text-zinc-400 sm:inline">
            {session.username}{' '}
            <span className="text-zinc-600">·</span>{' '}
            <span className="text-emerald-400/90">{session.role}</span>
          </span>
        )}
        <Link
          to="/"
          className="rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.04]"
        >
          View site
        </Link>
        <button
          type="button"
          onClick={() => {
            logoutAdmin()
            window.location.href = '/admin/login'
          }}
          className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/[0.1]"
        >
          Log out
        </button>
      </div>
    </header>
  )
}
