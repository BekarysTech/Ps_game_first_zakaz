import { SectionReveal } from './SectionReveal'
import { useI18n } from '../i18n/useI18n'

export function Pricing() {
  const { t } = useI18n()

  const plans = [
    {
      name: t('pricing.hourlyName'),
      price: '$18',
      unit: t('pricing.hourlyUnit'),
      desc: t('pricing.hourlyDesc'),
      features: [t('pricing.hourlyF1'), t('pricing.hourlyF2'), t('pricing.hourlyF3')],
      cta: t('pricing.hourlyCta'),
      highlight: false,
    },
    {
      name: t('pricing.vipName'),
      price: '$64',
      unit: t('pricing.vipUnit'),
      desc: t('pricing.vipDesc'),
      features: [t('pricing.vipF1'), t('pricing.vipF2'), t('pricing.vipF3')],
      cta: t('pricing.vipCta'),
      highlight: true,
    },
    {
      name: t('pricing.tourName'),
      price: '$120',
      unit: t('pricing.tourUnit'),
      desc: t('pricing.tourDesc'),
      features: [t('pricing.tourF1'), t('pricing.tourF2'), t('pricing.tourF3')],
      cta: t('pricing.tourCta'),
      highlight: false,
    },
  ]

  return (
    <section id="pricing" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#39ff14]/90">
            {t('pricing.kicker')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t('pricing.title')}
          </h2>
          <p className="mt-4 max-w-2xl text-white/55">{t('pricing.lead')}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <SectionReveal key={p.name} delayMs={i * 70}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-8 transition duration-500 ${
                  p.highlight
                    ? 'border-[#39ff14]/45 bg-[#39ff14]/[0.06] shadow-[0_0_60px_rgba(57,255,20,0.12)]'
                    : 'glass-panel border-white/[0.08]'
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-[#39ff14]/40 bg-black px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#39ff14]">
                    {t('pricing.popular')}
                  </span>
                )}
                <h3 className="text-lg font-medium text-white/90">{p.name}</h3>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-white">{p.price}</span>
                  <span className="text-sm text-white/45">{p.unit}</span>
                </p>
                <p className="mt-4 text-sm text-white/55">{p.desc}</p>
                <ul className="mt-8 flex-1 space-y-3 text-sm text-white/70">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39ff14] shadow-[0_0_8px_#39ff14]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-10 inline-flex justify-center rounded-full px-5 py-3 text-center text-sm font-medium transition ${
                    p.highlight
                      ? 'btn-neon'
                      : 'border border-white/12 bg-white/[0.03] text-white/85 hover:border-[#39ff14]/35'
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
