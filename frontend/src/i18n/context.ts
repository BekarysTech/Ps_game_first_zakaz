import { createContext } from 'react'
import type { Locale } from './types'
import type { messages } from './messages'

type Msg = (typeof messages)['kk']

export type TI18nPath =
  | `nav.${keyof Msg['nav']}`
  | `hero.${keyof Msg['hero']}`
  | `booking.${keyof Msg['booking']}`
  | `services.${keyof Msg['services']}`
  | `pricing.${keyof Msg['pricing']}`
  | `gallery.${keyof Msg['gallery']}`
  | `about.${keyof Msg['about']}`
  | `contact.${keyof Msg['contact']}`
  | `footer.${keyof Msg['footer']}`
  | `loader.${keyof Msg['loader']}`
  | `pollsPage.${keyof Msg['pollsPage']}`

export type I18nContextValue = {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (path: TI18nPath) => string
}

export const I18nContext = createContext<I18nContextValue | null>(null)
