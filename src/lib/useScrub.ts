import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './motion'

// How far a picture moves, as a share of its frame's height.
const TRAVEL = 0.6

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/**
 * Scrolls tall pictures inside their frames as the page scrolls. Put the ref
 * on the section and data-scrub on each picture's wrapper; the wrapper's
 * parent is the frame. The value of data-scrub is where in the picture to
 * start, as a share of its height.
 */
export function useScrub<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const movers = [...root.querySelectorAll<HTMLElement>('[data-scrub]')]
    let raf = 0
    let visible = false
    let now = -1

    const target = () => {
      const { top, height } = root.getBoundingClientRect()
      const vh = window.innerHeight
      // From when most of the picture is on screen until it leaves.
      return clamp((vh * 0.3 - top) / (height + vh * 0.1))
    }

    const tick = () => {
      const to = target()
      now = now < 0 || Math.abs(to - now) < 0.0005 ? to : now + (to - now) * 0.16
      for (const el of movers) {
        const frame = el.parentElement!.clientHeight
        const start = Number(el.dataset.scrub) * el.offsetHeight
        const travel = Math.min(frame * TRAVEL, Math.max(0, el.offsetHeight - start - frame))
        el.style.transform = `translate3d(0, ${(-start - travel * now).toFixed(1)}px, 0)`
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
