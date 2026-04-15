import { SectionReveal } from './SectionReveal'
import { useI18n } from '../i18n/useI18n'

export function Gallery() {
  const { t } = useI18n()

  const photos = [
    {
      src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
      alt: t('gallery.alt1'),
    },
    {
      src: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=80',
      alt: t('gallery.alt2'),
    },
    {
      src: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
      alt: t('gallery.alt3'),
    },
    {
      src: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80',
      alt: t('gallery.alt4'),
    },
    {
      src: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=80',
      alt: t('gallery.alt5'),
    },
    {
      src: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=900&q=80',
      alt: t('gallery.alt6'),
    },
  ]

  return (
    <section id="gallery" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#39ff14]/90">
            {t('gallery.kicker')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t('gallery.title')}
          </h2>
          <p className="mt-4 max-w-2xl text-white/55">{t('gallery.lead')}</p>
        </SectionReveal>

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {photos.map((ph, i) => (
            <SectionReveal key={ph.src} delayMs={i * 50}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">
                <img
                  src={ph.src}
                  alt={ph.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105 group-hover:brightness-110"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="pointer-events-none absolute inset-0 border border-transparent transition duration-500 group-hover:border-[#39ff14]/45 group-hover:shadow-[inset_0_0_40px_rgba(57,255,20,0.12)]" />
              </figure>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
