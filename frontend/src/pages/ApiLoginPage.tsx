import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiLogin } from '../lib/api'
import { useI18n } from '../i18n/useI18n'

export function ApiLoginPage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await apiLogin(username, password)
      navigate('/polls', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-svh bg-black px-4 py-24 text-white">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-neon/25 bg-zinc-950/90 p-8 shadow-[0_0_40px_rgba(57,255,20,0.08)]">
        <h1 className="text-xl font-semibold text-white">{t('pollsPage.loginTitle')}</h1>
        <p className="mt-2 text-sm text-white/50">
          Django user (same as <code className="text-neon/80">createsuperuser</code>).
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <label className="block text-sm">
            <span className="mb-1 block text-white/60">{t('pollsPage.username')}</span>
            <input
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-white outline-none focus:border-neon/50"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-white/60">{t('pollsPage.password')}</span>
            <input
              type="password"
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-white outline-none focus:border-neon/50"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-neon py-2.5 text-sm font-semibold text-black transition hover:bg-[#5cff3d] disabled:opacity-50"
          >
            {loading ? '…' : t('pollsPage.submit')}
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/polls" className="text-neon/80 underline-offset-4 hover:underline">
            {t('pollsPage.backHome')} →
          </Link>
        </p>
      </div>
    </div>
  )
}
