import { useCallback, useEffect, useState } from 'react'

export type Parallax = { x: number; y: number }

/** Normalized mouse position in roughly [-1, 1] for parallax transforms */
export function useMouseParallax() {
  const [parallax, setParallax] = useState<Parallax>({ x: 0, y: 0 })

  const onMove = useCallback((e: MouseEvent) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2
    const ny = (e.clientY / window.innerHeight - 0.5) * 2
    setParallax({ x: nx, y: ny })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [onMove])

  return parallax
}
