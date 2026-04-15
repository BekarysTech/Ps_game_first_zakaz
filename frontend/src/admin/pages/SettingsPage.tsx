export function SettingsPage() {
  const user = import.meta.env.VITE_ADMIN_USERNAME ?? 'admin'
  const hasCustomPassword = Boolean(import.meta.env.VITE_ADMIN_PASSWORD)

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-white">Settings</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Admin credentials and data storage (local-first for this build).
        </p>
      </div>

      <section className="rounded-2xl border border-white/[0.06] bg-zinc-900/40 p-6">
        <h3 className="text-sm font-semibold text-white">Environment</h3>
        <p className="mt-2 text-sm text-zinc-400">
          Set <code className="rounded bg-black/40 px-1.5 py-0.5 text-emerald-300/90">VITE_ADMIN_USERNAME</code>{' '}
          and{' '}
          <code className="rounded bg-black/40 px-1.5 py-0.5 text-emerald-300/90">VITE_ADMIN_PASSWORD</code>{' '}
          in a <code className="rounded bg-black/40 px-1.5 py-0.5">.env</code> file (do not commit secrets).
          Restart <code className="rounded bg-black/40 px-1.5 py-0.5">npm run dev</code> after changes.
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-500">Configured username</dt>
            <dd className="text-white">{user}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-500">Custom password from env</dt>
            <dd className="text-white">{hasCustomPassword ? 'Yes' : 'No (using dev default)'}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-2xl border border-white/[0.06] bg-zinc-900/40 p-6">
        <h3 className="text-sm font-semibold text-white">Data</h3>
        <p className="mt-2 text-sm text-zinc-400">
          Orders are stored in <code className="rounded bg-black/40 px-1.5 py-0.5">localStorage</code>{' '}
          under key <code className="rounded bg-black/40 px-1.5 py-0.5">nova-lounge-bookings-v1</code>.
          Replace <code className="rounded bg-black/40 px-1.5 py-0.5">src/lib/bookings.ts</code> with API
          calls when you deploy a backend.
        </p>
      </section>
    </div>
  )
}
