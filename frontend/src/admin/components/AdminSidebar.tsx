import { NavLink } from 'react-router-dom'

const linkBase =
  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors'
const inactive = 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
const active = 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25'

const items = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '◆' },
  { to: '/admin/orders', label: 'Orders', icon: '☰' },
  { to: '/admin/users', label: 'Users', icon: '◎' },
  { to: '/admin/settings', label: 'Settings', icon: '⚙' },
] as const

export function AdminSidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-white/[0.06] bg-zinc-950/80 backdrop-blur-xl">
      <div className="border-b border-white/[0.06] px-5 py-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400/90">
          Control
        </p>
        <p className="mt-1 text-lg font-semibold tracking-tight text-white">Admin Panel</p>
        <p className="mt-1 text-xs text-zinc-500">Orders & system</p>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 p-3">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
            end={item.to === '/admin/dashboard'}
          >
            <span className="text-base opacity-80" aria-hidden>
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-white/[0.06] p-4 text-xs text-zinc-600">
        Local data · upgrade to API when ready
      </div>
    </aside>
  )
}
