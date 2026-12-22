import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './motion'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/**
 * Scrolls tall pictures inside their frames as the page scrolls. Put the ref
 * on the section and data-scrub on each picture's wrapper; the wrapper's
 * parent is the frame.
 */
export function useScrub<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const movers = [...root.querySelectorAll<HTMLElement>('[data-scrub]')]
    const pinned = window.matchMedia('(min-width: 1024px)')
    let raf = 0
    let visible = false
    let now = -1

    const target = () => {
      const { top, height } = root.getBoundingClientRect()
      const vh = window.innerHeight
      // Pinned on large screens: runs for as long as the section stays put.
      // On phones it runs while the section passes through the screen.
      return clamp(pinned.matches ? -top / (height - vh) : (vh * 0.12 - top) / height)
    }

    const tick = () => {
      const to = target()
      now = now < 0 || Math.abs(to - now) < 0.0005 ? to : now + (to - now) * 0.16
      for (const el of movers) {
        const travel = Math.max(0, el.offsetHeight - el.parentElement!.clientHeight)
        el.style.transform = `translate3d(0, ${(-travel * now).toFixed(1)}px, 0)`
      }
      raf = visible && now !== to ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (visible && !raf) raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      wake()
    })
    io.observe(root)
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
