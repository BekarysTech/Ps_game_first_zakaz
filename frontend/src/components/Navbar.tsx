import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'
import { LOCALE_LABEL } from '../i18n/types'

const links: { href: string; key: 'services' | 'pricing' | 'gallery' | 'about' | 'book' }[] = [
  { href: '#services', key: 'services' },
  { href: '#pricing', key: 'pricing' },
  { href: '#gallery', key: 'gallery' },
  { href: '#about', key: 'about' },
  { href: '#contact', key: 'book' },
]

export function Navbar() {
  const { t, locale, setLocale } = useI18n()
  const [open, setOpen] = useState(false)

  function labelFor(k: (typeof links)[number]['key']) {
    const map = {
      services: 'nav.services',
      pricing: 'nav.pricing',
      gallery: 'nav.gallery',
      about: 'nav.about',
      book: 'nav.book',
    } as const
    return t(map[k])
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav className="glass-panel mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-3 md:gap-4 md:px-8">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neon/30 bg-neon/10-text-neonow-[0_0_20px_rgba(57,255,20,0.2)] transition group-hover:border-neon/60p-hover:shadow-[0_0_28px_rgba(57,255,20,0.35)]">
            PS
          </span>
          <span className="hidden truncate sm:inline">{t('nav.brand')}</span>
        </a>

        <div className="flex items-center gap-1 rounded-xl border border-white/8lack/30 p-1">
          {(['kk', 'ru'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLocale(l)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition md:px-3 ${
                locale === l
                  ? 'bg-neon/20-text-neonow-[0_0_16px_rgba(57,255,20,0.2)]'
                  : 'text-white/50 hover:text-white/85'
              }`}
              aria-pressed={locale === l}
            >
              {LOCALE_LABEL[l]}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-white/80 md:hidden"
          aria-expanded={open}
          aria-label={open ? t('nav.menuClose') : t('nav.menuOpen')}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-white/65 transition hover:bg-white/4 hover:text-white"
              >
                {labelFor(l.key)}
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/polls"
              className="rounded-lg px-3 py-2 text-sm text-white/65 transition hover:bg-white/4 hover:text-neon/90"
            >
              {t('nav.polls')}
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              className="rounded-lg px-3 py-2 text-sm text-white/65 transition hover:bg-white/4r:text-white"
            >
              {t('nav.accountLogin')}
            </Link>
          </li>
        </ul>

        <a href="#contact" className="btn-neon hidden text-sm sm:inline-flex">
          {t('nav.reserve')}
        </a>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl md:hidden">
          <div className="glass-panel rounded-2xl px-2 py-2">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="block rounded-xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/4r:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {labelFor(l.key)}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/polls"
                  className="block rounded-xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/4 hover:text-neon"
                  onClick={() => setOpen(false)}
                >
                  {t('nav.polls')}
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="block rounded-xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/4 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {t('nav.accountLogin')}
                </Link>
              </li>
              <li className="p-2">
                <a
                  href="#contact"
                  className="btn-neon block w-full text-center text-sm"
                  onClick={() => setOpen(false)}
                >
                  {t('nav.reserve')}
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}
