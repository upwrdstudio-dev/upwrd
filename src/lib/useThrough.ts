import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './motion'

/**
 * Calls `move` with how far an element has travelled through the window: 0 as
 * its top edge appears at the bottom, 1 as its bottom edge leaves at the top.
 * Only runs while the element is on screen.
 */
export function useThrough<T extends HTMLElement>(move: (el: T, through: number) => void) {
  const ref = useRef<T>(null)
  const latest = useRef(move)
  latest.current = move

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let raf = 0
    let seen = false
    const run = () => {
      raf = 0
      const { top, height } = el.getBoundingClientRect()
      latest.current(el, Math.min(1, Math.max(0, (window.innerHeight - top) / (window.innerHeight + height))))
    }
    const wake = () => {
      if (seen && !raf) raf = requestAnimationFrame(run)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting
        wake()
      },
      { rootMargin: '10%' },
    )
    io.observe(el)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
    }
  }, [])

  return ref
}
