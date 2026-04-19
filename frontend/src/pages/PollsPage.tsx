import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { clearTokens, getAccessToken } from '../lib/api'
import { type Poll, fetchPolls, votePoll } from '../lib/pollsApi'
import { useI18n } from '../i18n/useI18n'

export function PollsPage() {
  const { t } = useI18n()
  const [polls, setPolls] = useState<Poll[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [flash, setFlash] = useState<string | null>(null)
  const [votingId, setVotingId] = useState<number | null>(null)
  const token = getAccessToken()

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchPolls()
      setPolls(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function onVote(pollId: number, optionId: number) {
    if (!token) return
    setVotingId(optionId)
    setFlash(null)
    try {
      const res = await votePoll(pollId, optionId)
      setFlash(res.detail || t('pollsPage.thanks'))
      setPolls((prev) => prev.map((p) => (p.id === res.poll.id ? res.poll : p)))
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setVotingId(null)
    }
  }

  return (
    <div className="min-h-svh bg-black px-4 py-24 text-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight">{t('pollsPage.title')}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link
              to="/"
              className="text-white/50 underline-offset-4 transition hover:text-white hover:underline"
            >
              {t('pollsPage.backHome')}
            </Link>
            {token ? (
              <button
                type="button"
                onClick={() => {
                  clearTokens()
                  window.location.reload()
                }}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-white/70 hover:bg-white/4"
              >
                {t('pollsPage.logout')}
              </button>
            ) : (
              <Link
                to="/login"
                className="rounded-lg border border-neon/40 bg-neon/10 px-3 py-1.5 text-neon hover:bg-neon/20"
              >
                {t('nav.accountLogin')}
              </Link>
            )}
          </div>
        </div>

        {flash && (
          <p className="mb-4 rounded-xl border border-neon/30 bg-neon/10 px-4 py-2 text-sm text-neon">
            {flash}
          </p>
        )}

        {loading && <p className="text-white/50">{t('pollsPage.loading')}</p>}
        {error && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {t('pollsPage.error')}: {error}
          </p>
        )}

        {!loading && !error && polls.length === 0 && (
          <p className="text-white/45">{t('pollsPage.empty')}</p>
        )}

        <ul className="mt-8 space-y-8">
          {polls.map((poll) => (
            <li
              key={poll.id}
              className="rounded-2xl border border-white/8 bg-white/2 p-5"
            >
              <h2 className="text-lg font-medium text-white">{poll.title}</h2>
              <p className="mt-1 text-xs text-white/35">
                #{poll.id} · {new Date(poll.created_at).toLocaleString()}
              </p>
              <ul className="mt-4 space-y-2">
                {poll.options.map((opt) => (
                  <li
                    key={opt.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3"
                  >
                    <span className="text-white/90">{opt.text}</span>
                    <span className="text-xs text-white/40">
                      {opt.votes_count} {t('pollsPage.votes')}
                    </span>
                    {token ? (
                      <button
                        type="button"
                        disabled={votingId !== null}
                        onClick={() => void onVote(poll.id, opt.id)}
                        className="rounded-lg bg-[#39ff14]/90 px-3 py-1.5 text-xs font-semibold text-black hover:bg-[#5cff3d] disabled:opacity-50"
                      >
                        {t('pollsPage.vote')}
                      </button>
                    ) : (
                      <span className="text-xs text-white/35">{t('pollsPage.needLogin')}</span>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
