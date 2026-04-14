import { useState, type FormEvent } from 'react'
import { SectionReveal } from './SectionReveal'
import { useI18n } from '../i18n/useI18n'

export function Contact() {
  const { t } = useI18n()
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-28 px-4 pb-32 pt-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#39ff14]/90">
            {t('contact.kicker')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t('contact.title')}
          </h2>
          <p className="mt-4 max-w-2xl text-white/55">{t('contact.lead')}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <SectionReveal className="lg:col-span-3">
            <form onSubmit={onSubmit} className="glass-panel space-y-5 rounded-2xl p-8 md:p-10">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-2 block text-white/50">{t('contact.name')}</span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder={t('contact.namePh')}
                    className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#39ff14]/55 focus:shadow-[0_0_0_3px_rgba(57,255,20,0.12)]"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-2 block text-white/50">{t('contact.email')}</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={t('contact.emailPh')}
                    className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#39ff14]/55 focus:shadow-[0_0_0_3px_rgba(57,255,20,0.12)]"
                  />
                </label>
              </div>
              <label className="block text-sm">
                <span className="mb-2 block text-white/50">{t('contact.date')}</span>
                <input
                  name="date"
                  type="date"
                  className="w-full rounded-xl border border-white/[0.08] bg-black/40 px-4 py-3 text-white outline-none transition focus:border-[#39ff14]/55 focus:shadow-[0_0_0_3px_rgba(57,255,20,0.12)]"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block text-white/50">{t('contact.message')}</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder={t('contact.msgPh')}
                  className="w-full resize-none rounded-xl border border-white/[0.08] bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#39ff14]/55 focus:shadow-[0_0_0_3px_rgba(57,255,20,0.12)]"
                />
              </label>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button type="submit" className="btn-neon">
                  {t('contact.send')}
                </button>
                {sent && <span className="text-sm text-[#39ff14]/90">{t('contact.sent')}</span>}
              </div>
            </form>
          </SectionReveal>

          <SectionReveal className="lg:col-span-2" delayMs={120}>
            <div className="flex h-full flex-col gap-6">
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="text-sm font-medium text-white">{t('contact.visit')}</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-white/55">
                  {t('contact.address')}
                </p>
                <p className="mt-4 text-sm text-white/45">{t('contact.hours')}</p>
              </div>
              <div className="glass-panel flex flex-1 flex-col overflow-hidden rounded-2xl">
                <div className="border-b border-white/[0.06] px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                  {t('contact.mapTitle')}
                </div>
                <div className="relative min-h-[220px] flex-1 bg-gradient-to-br from-white/[0.04] to-transparent">
                  <div className="absolute inset-8 rounded-xl border border-dashed border-[#39ff14]/20 bg-black/30 transition hover:border-[#39ff14]/45 hover:shadow-[0_0_40px_rgba(57,255,20,0.08)]" />
                  <p className="absolute bottom-6 left-6 right-6 text-center text-xs text-white/35">
                    {t('contact.mapHint')}
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
