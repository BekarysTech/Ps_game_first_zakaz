import { type FormEvent, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { isAdminAuthenticated, loginAdmin } from '../auth'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/admin/dashboard'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin/dashboard" replace />
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (loginAdmin(username, password)) {
      navigate(from, { replace: true })
    } else {
      setError('Invalid username or password.')
    }
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-zinc-950 px-4 text-zinc-100">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-zinc-900/60 p-8 shadow-2xl backdrop-blur-xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-400/90">
          Secure
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Owner / manager access only. Credentials are set via environment variables.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block text-zinc-400">Username</span>
            <input
              className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-4 py-2.5 text-white outline-none ring-emerald-500/0 transition focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/20"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block text-zinc-400">Password</span>
            <input
              type="password"
              className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-4 py-2.5 text-white outline-none ring-emerald-500/0 transition focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/20"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500/90 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            Enter dashboard
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-600">
          <a href="/" className="text-zinc-400 underline-offset-4 hover:underline">
            Back to site
          </a>
        </p>
      </div>
    </div>
  )
}
