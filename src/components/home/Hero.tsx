import { useEffect, useRef, useState } from 'react'
import { Btn, Container, TextLink, nb } from '../ui'
import { prefersReducedMotion } from '../../lib/motion'
import { whatsappLink } from '../../data/site'

const scene = (name: string, widths: number[]) => widths.map((w) => `/images/scene/${name}-${w}.webp ${w}w`).join(', ')

/** The moving version of the picture: the three sites scroll and the light shifts. */
function Film() {
  const ref = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string>()
  const [playing, setPlaying] = useState(false)

  // Fetched once the page has settled, and not at all for people who ask for
  // less movement or less data. The still underneath is its first frame.
  useEffect(() => {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    if (prefersReducedMotion() || saveData) return
    const stop = new AbortController()
    let url: string | undefined
    // Downloaded whole and played from memory: Cloudflare ignores range
    // requests for these files, and Safari won't stream a video without them.
    const start = async () => {
      const file = window.matchMedia('(min-width: 640px)').matches ? '/video/hero.mp4' : '/video/hero-phone.mp4'
      try {
        const res = await fetch(file, { signal: stop.signal })
        if (!res.ok) return
        const film = await res.blob()
        if (stop.signal.aborted) return
        url = URL.createObjectURL(film)
        setSrc(url)
      } catch {
        // The still stays up.
      }
    }
    const wait = setTimeout(start, 900)
    return () => {
      clearTimeout(wait)
      stop.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !src) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()))
    io.observe(el)
    return () => io.disconnect()
  }, [src])

  if (!src) return null
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-700 sm:object-right-bottom ${playing ? '' : 'opacity-0'}`}
    />
  )
}

export default function Hero() {
  return (
    <section className="hero relative overflow-hidden bg-stone">
      <picture>
        <source media="(min-width: 640px)" srcSet={scene('hero', [1200, 1920, 2880])} sizes="100vw" />
        <img
          src="/images/scene/hero-phone-1200.webp"
          srcSet={scene('hero-phone', [640, 1200])}
          sizes="100vw"
          alt="Our websites for The Brick, Chi Hao and Virtue Trustee, shown as panels leaning on a sunlit wall"
          // React 18 only knows the lower-case spelling.
          {...{ fetchpriority: 'high' }}
          className="absolute inset-0 h-full w-full object-cover object-bottom sm:object-right-bottom"
        />
      </picture>
      <Film />

      <Container className="relative pt-[92px] sm:pt-[min(11vw,20vh)] lg:pt-[min(12.5vw,23vh)]">
        <h1 className="max-w-[9em] text-[clamp(36px,10.2vw,52px)] leading-[1.05] tracking-[-0.022em] sm:max-w-[7.5em] sm:text-[clamp(32px,5.1vw,92px)]">
          We make websites for Malaysian businesses
        </h1>
        {/* From here on the words stay left of the panels, which start 39% across. */}
        <p className="mt-4 max-w-[21em] text-pretty leading-[1.45] sm:max-w-[min(20em,32vw)] lg:mt-6 lg:text-[21px]">
          A small studio in Kuala Lumpur. <span className="sm:max-lg:hidden">We do packaging and posters too.</span>{' '}
          {nb('Websites start at RM 1,500.')}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 sm:max-w-[34vw] lg:mt-8">
          <Btn to={whatsappLink()}>WhatsApp us</Btn>
          <TextLink to="/work">See our work</TextLink>
        </div>
      </Container>
    </section>
  )
}
