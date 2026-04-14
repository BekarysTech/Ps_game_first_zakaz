import { useI18n } from '../i18n/useI18n'

type Props = {
  fading: boolean
}

export function LoadingScreen({ fading }: Props) {
  const { t } = useI18n()

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-[700ms] ease-out ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden={fading}
    >
      <svg
        className="h-40 w-64 max-w-[80vw] text-[#39ff14]"
        viewBox="0 0 320 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="320" y2="160">
            <stop offset="0%" stopColor="#39ff14" stopOpacity="0" />
            <stop offset="45%" stopColor="#39ff14" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#39ff14" stopOpacity="0" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M8 120 L120 40 L200 100 L312 28"
          stroke="url(#lg)"
          strokeWidth="2"
          filter="url(#glow)"
          strokeLinecap="round"
          strokeDasharray="480"
          className="animate-[loader-line_1.8s_ease-out_forwards]"
        />
        <path
          d="M24 132 L140 52 L220 112 L300 48"
          stroke="rgba(57,255,20,0.35)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="420"
          className="animate-[loader-line_2s_ease-out_0.15s_forwards]"
        />
      </svg>
      <p className="mt-6 text-xs font-medium uppercase tracking-[0.35em] text-white/50">
        {t('loader.status')}
      </p>
    </div>
  )
}
