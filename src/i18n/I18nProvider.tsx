import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Locale } from './types'
import { messages } from './messages'
import { I18nContext, type I18nContextValue, type TI18nPath } from './context'

const STORAGE_KEY = 'nova-lounge-locale'

type Msg = (typeof messages)['kk']

function readLocale(): Locale {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (s === 'kk' || s === 'ru') return s
  } catch {
    /* ignore */
  }
  return 'kk'
}

function getString(locale: Locale, path: TI18nPath): string {
  const [a, b] = path.split('.') as [keyof Msg, string]
  const group = messages[locale][a] as Record<string, string>
  const v = group[b]
  return typeof v === 'string' ? v : path
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() =>
    typeof window !== 'undefined' ? readLocale() : 'kk',
  )

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'kk' ? 'kk' : 'ru'
  }, [locale])

  const t = useCallback(
    (path: TI18nPath) => {
      return getString(locale, path)
    },
    [locale],
  )

  const value: I18nContextValue = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
