import { getAdminSession } from '../auth'

export function UsersPage() {
  const session = getAdminSession()

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Users & roles</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Role-based access is enforced on the admin routes. Plug in a backend to manage multiple
          staff accounts.
        </p>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-zinc-900/40 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Current session</p>
        {session ? (
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Username</dt>
              <dd className="font-medium text-white">{session.username}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Role</dt>
              <dd className="font-medium text-emerald-300">{session.role}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 text-sm text-zinc-500">Not signed in.</p>
        )}
      </div>

      <div className="rounded-2xl border border-dashed border-white/[0.12] bg-zinc-950/40 p-6 text-sm text-zinc-400">
        <p className="font-medium text-zinc-300">Planned</p>
        <ul className="mt-3 list-inside list-disc space-y-1">
          <li>Owner / manager roles with API-backed permissions</li>
          <li>Invite flows, audit log, per-user activity</li>
        </ul>
      </div>
    </div>
  )
}
