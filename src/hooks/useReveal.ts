import { useEffect, useRef, useState } from 'react'

const defaultIo: IntersectionObserverInit = {
  threshold: 0.12,
  rootMargin: '0px 0px -8% 0px',
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = defaultIo,
) {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        io.unobserve(el)
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
  }, [options])

  return { ref, visible }
}
