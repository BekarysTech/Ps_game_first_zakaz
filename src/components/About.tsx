import { SectionReveal } from './SectionReveal'
import { useI18n } from '../i18n/useI18n'

export function About() {
  const { t } = useI18n()

  const points = [
    { title: t('about.p1Title'), body: t('about.p1Body') },
    { title: t('about.p2Title'), body: t('about.p2Body') },
    { title: t('about.p3Title'), body: t('about.p3Body') },
  ]

  return (
    <section id="about" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center">
        <SectionReveal>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#39ff14]/90">
            {t('about.kicker')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t('about.title')}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/55">{t('about.body')}</p>
        </SectionReveal>

        <div className="space-y-5">
          {points.map((pt, i) => (
            <SectionReveal key={pt.title} delayMs={i * 90}>
              <div className="glass-panel flex gap-4 rounded-2xl p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#39ff14]/25 text-sm font-semibold text-[#39ff14]">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-medium text-white">{pt.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{pt.body}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
