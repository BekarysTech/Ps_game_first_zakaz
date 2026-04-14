/** Full-viewport looped video from `public/video/` — scrim keeps foreground readable */
export function VideoBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      <video
        className="h-full w-full scale-[1.02] object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src="/video/video.mp4" type="video/mp4" />
      </video>
      {/* Darken + tint so neon UI and type stay legible */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[#39ff14]/[0.03] mix-blend-overlay"
        aria-hidden
      />
    </div>
  )
}
