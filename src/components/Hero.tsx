import { EnergyCanvas } from './EnergyCanvas'
import { BookingPanel } from './BookingPanel'
import { useI18n } from '../i18n/useI18n'
import type { Parallax } from '../hooks/useMouseParallax'

type Props = {
  parallax: Parallax
}

export function Hero({ parallax }: Props) {
  const { t } = useI18n()

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-28 md:px-8"
    >
      <EnergyCanvas parallax={parallax} />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute -left-1/4 top-1/3 h-px w-[150%] rotate-[-32deg] bg-gradient-to-r from-transparent via-[#39ff14]/50 to-transparent opacity-70"
          style={{
            animation: 'line-diag 16s linear infinite',
            filter: 'drop-shadow(0 0 14px rgba(57,255,20,0.45))',
            transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 8}px, 0)`,
          }}
        />
        <div
          className="absolute -left-1/4 top-1/2 h-px w-[150%] rotate-[-32deg] bg-gradient-to-r from-transparent via-[#39ff14]/25 to-transparent opacity-50"
          style={{
            animation: 'line-diag 20s linear infinite',
            animationDelay: '2s',
            transform: `translate3d(${parallax.x * -8}px, ${parallax.y * 6}px, 0)`,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-[#39ff14]/90">
          {t('hero.eyebrow')}
        </p>
        <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-[1.05]">
          {t('hero.title')}
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-base text-white/55 md:text-lg">
          {t('hero.subtitle')}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact" className="btn-neon">
            {t('hero.ctaBook')}
          </a>
          <a
            href="#services"
            className="rounded-full border border-white/10 bg-white/[0.03] px-7 py-3 text-sm font-medium text-white/80 backdrop-blur-sm transition hover:border-[#39ff14]/35 hover:text-white"
          >
            {t('hero.ctaServices')}
          </a>
        </div>

        <div
          className="relative mt-14 w-full max-w-lg md:mt-16"
          style={{
            transform: `translate3d(${parallax.x * -6}px, ${parallax.y * -4}px, 0)`,
          }}
        >
          <div className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(57,255,20,0.14),transparent_65%)] blur-2xl" />
          <BookingPanel />
        </div>
      </div>
    </section>
  )
}
