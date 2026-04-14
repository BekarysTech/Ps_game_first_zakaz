import type { Parallax } from '../hooks/useMouseParallax'

type Props = {
  parallax: Parallax
}

/** Fixed vertical energy strips + ambient glow (CSS), parallax-shifted */
export function NeonDecor({ parallax }: Props) {
  const px = parallax.x * 10
  const py = parallax.y * 8

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[1] h-full w-[min(8vw,72px)] overflow-hidden"
        style={{
          transform: `translate3d(${px * 0.4}px, ${py * 0.25}px, 0)`,
        }}
        aria-hidden
      >
        {[12, 30, 48, 66].map((left, i) => (
          <div
            key={left}
            className="absolute top-0 h-[140%] w-px bg-gradient-to-b from-transparent via-[#39ff14]/80 to-transparent opacity-70"
            style={{
              left,
              animation: `line-v ${10 + i * 2}s linear infinite`,
              animationDelay: `${i * 1.8}s`,
              filter: 'drop-shadow(0 0 6px rgba(57,255,20,0.6))',
            }}
          />
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#39ff14]/[0.07] to-transparent"
          style={{ transform: `translateX(${px * 0.15}px)` }}
        />
      </div>

      <div
        className="pointer-events-none fixed -left-32 top-1/4 z-0 h-96 w-96 rounded-full bg-[#39ff14]/[0.06] blur-[100px]"
        style={{ transform: `translate3d(${px * 2}px, ${py}px, 0)` }}
        aria-hidden
      />
      <div
        className="pointer-events-none fixed -right-24 bottom-1/4 z-0 h-80 w-80 rounded-full bg-[#39ff14]/[0.05] blur-[90px]"
        style={{ transform: `translate3d(${-px * 1.5}px, ${-py}px, 0)` }}
        aria-hidden
      />
    </>
  )
}

/** Horizontal neon sweep for section breaks */
export function NeonSweep() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-1/2 z-0 h-px overflow-hidden opacity-80"
      aria-hidden
    >
      <div
        className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#39ff14] to-transparent opacity-60"
        style={{
          animation: 'line-h 22s linear infinite',
          filter: 'drop-shadow(0 0 12px rgba(57,255,20,0.55))',
        }}
      />
    </div>
  )
}
