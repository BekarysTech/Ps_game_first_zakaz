import { useEffect, useRef } from 'react'
import type { Parallax } from '../hooks/useMouseParallax'

type Props = {
  parallax: Parallax
  className?: string
}

/** Canvas energy paths — diagonal flows in hero + subtle reactivity to mouse */
export function EnergyCanvas({ parallax, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const parallaxRef = useRef(parallax)

  useEffect(() => {
    parallaxRef.current = parallax
  }, [parallax])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { clientWidth, clientHeight } = canvas
      canvas.width = clientWidth * dpr
      canvas.height = clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const draw = () => {
      t += 0.016
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      const p = parallaxRef.current
      const mx = p.x * 14
      const my = p.y * 12

      const lines = [
        { x0: w * 0.08 + mx, y0: h * 0.92 + my, len: 1.15, speed: 0.45, phase: 0 },
        { x0: w * 0.22 + mx * 0.5, y0: h * 0.88, len: 1.05, speed: 0.52, phase: 1.2 },
        { x0: w * 0.72 - mx * 0.4, y0: h * 0.95, len: 1.1, speed: 0.38, phase: 2.1 },
      ]

      ctx.lineCap = 'round'
      lines.forEach((L, i) => {
        const phase = t * L.speed + L.phase
        const startX = L.x0 + Math.sin(phase * 0.7) * 8
        const startY = L.y0
        const angle = -0.55 + Math.sin(phase * 0.3) * 0.06 + p.x * 0.04
        const len = Math.hypot(w, h) * L.len

        const grad = ctx.createLinearGradient(
          startX,
          startY,
          startX + Math.cos(angle) * len,
          startY + Math.sin(angle) * len,
        )
        grad.addColorStop(0, 'rgba(57,255,20,0)')
        grad.addColorStop(0.35, 'rgba(57,255,20,0.15)')
        grad.addColorStop(0.55, 'rgba(57,255,20,0.85)')
        grad.addColorStop(0.72, 'rgba(57,255,20,0.2)')
        grad.addColorStop(1, 'rgba(57,255,20,0)')

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.4 + i * 0.35
        ctx.shadowColor = 'rgba(57,255,20,0.75)'
        ctx.shadowBlur = 12 + i * 4

        ctx.beginPath()
        ctx.moveTo(startX, startY)
        ctx.lineTo(startX + Math.cos(angle) * len, startY + Math.sin(angle) * len)
        ctx.stroke()

        const pulse = (phase * 80) % 1
        const px = startX + Math.cos(angle) * len * pulse
        const py = startY + Math.sin(angle) * len * pulse
        ctx.shadowBlur = 20
        ctx.strokeStyle = 'rgba(57,255,20,0.95)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(px, py, 2.2, 0, Math.PI * 2)
        ctx.stroke()
      })

      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    />
  )
}
