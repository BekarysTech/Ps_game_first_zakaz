/** Subtle drifting particles — lightweight CSS dots */
export function ParticleField() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {Array.from({ length: 48 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-px w-px rounded-full bg-[#39ff14]/30"
          style={{
            left: `${(i * 73) % 100}%`,
            top: `${(i * 47) % 100}%`,
            animation: `float ${8 + (i % 5)}s ease-in-out infinite`,
            animationDelay: `${(i % 10) * 0.4}s`,
            boxShadow: '0 0 8px rgba(57,255,20,0.35)',
          }}
        />
      ))}
    </div>
  )
}
