import { SectionReveal } from './SectionReveal'
import { NeonSweep } from './NeonDecor'
import { useI18n } from '../i18n/useI18n'

export function Services() {
  const { t } = useI18n()

  const items = [
    {
      title: t('services.ps5Title'),
      desc: t('services.ps5Desc'),
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-3-3v6M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: t('services.vipTitle'),
      desc: t('services.vipDesc'),
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      title: t('services.tourTitle'),
      desc: t('services.tourDesc'),
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="services" className="relative scroll-mt-28 px-4 py-24 md:px-8">
      <NeonSweep />
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#39ff14]/90">
            {t('services.kicker')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t('services.title')}
          </h2>
          <p className="mt-4 max-w-2xl text-white/55">{t('services.lead')}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <SectionReveal key={item.title} delayMs={i * 80}>
              <article className="group glass-panel relative h-full overflow-hidden rounded-2xl p-8 transition duration-500 hover:border-[#39ff14]/35 hover:shadow-[0_0_40px_rgba(57,255,20,0.12)]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(57,255,20,0.08),transparent_55%)] opacity-0 transition group-hover:opacity-100" />
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#39ff14]/25 bg-[#39ff14]/[0.07] text-[#39ff14] shadow-[0_0_24px_rgba(57,255,20,0.15)] transition group-hover:shadow-[0_0_32px_rgba(57,255,20,0.28)]">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{item.desc}</p>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
