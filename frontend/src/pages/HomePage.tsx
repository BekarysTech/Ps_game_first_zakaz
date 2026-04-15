import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Gallery } from '../components/Gallery'
import { Hero } from '../components/Hero'
import { LoadingScreen } from '../components/LoadingScreen'
import { Navbar } from '../components/Navbar'
import { NeonDecor } from '../components/NeonDecor'
import { ParticleField } from '../components/ParticleField'
import { VideoBackground } from '../components/VideoBackground'
import { Pricing } from '../components/Pricing'
import { Services } from '../components/Services'
import { useI18n } from '../i18n/useI18n'
import { useMouseParallax } from '../hooks/useMouseParallax'

export function HomePage() {
  const parallax = useMouseParallax()
  const { t } = useI18n()
  const [showLoader, setShowLoader] = useState(true)
  const [loaderFade, setLoaderFade] = useState(false)

  useEffect(() => {
    const t1 = window.setTimeout(() => setLoaderFade(true), 1700)
    const t2 = window.setTimeout(() => setShowLoader(false), 2600)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  return (
    <div className="relative min-h-svh bg-black text-white">
      <VideoBackground />

      {showLoader && <LoadingScreen fading={loaderFade} />}

      <ParticleField />
      <NeonDecor parallax={parallax} />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero parallax={parallax} />
          <Services />
          <Pricing />
          <Gallery />
          <About />
          <Contact />
        </main>

        <footer className="border-t border-white/[0.06] px-4 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-white/40 md:flex-row">
            <p>
              © {new Date().getFullYear()} {t('footer.line1')}
            </p>
            <p className="text-white/30">{t('footer.line2')}</p>
            <Link
              to="/admin/login"
              className="text-white/25 transition hover:text-white/50"
            >
              Admin
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
