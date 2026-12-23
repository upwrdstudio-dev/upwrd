import { useEffect, useRef, useState } from 'react'
import { Arrow, ArrowLink, Btn, Container, btn, nb } from '../ui'
import { Pic } from '../Pic'
import { DOOR_Z, Gallery, between, facing, type Shot } from '../../lib/gallery'
import { hasFinePointer, prefersReducedMotion } from '../../lib/motion'
import { projects } from '../../data/projects'
import { whatsappLink } from '../../data/site'

// The walk through the gallery. The section is several screens tall and its
// contents stay put while you scroll; how far you have scrolled moves the
// camera from the entrance past three client sites to the blank screen at the
// end, which fills the view and becomes the white page below.

const cases = ['The Brick by Justwine', 'Chi Hao 吃好', 'Virtue Trustee'].map((n) => projects.find((p) => p.name === n)!)

// Where the camera arrives and leaves, in screens scrolled: the entrance,
// three sites, the blank screen, and inside it.
const STOPS = [
  [0, 0.08],
  [0.8, 1.3],
  [1.9, 2.4],
  [3, 3.5],
  [4.1, 4.4],
  [4.74, 4.9],
]
const LENGTH = STOPS[5][1]
/** The next section slides up over the white screen, once it fills the view. */
const OVERLAP = 0.2
/** Phones and upright tablets get their own camera positions. */
const TALL = 0.95
const SQUEEZE = 0.66

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const ramp = (x: number, from: number, to: number) => {
  const t = clamp((x - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/** The camera at each stop, on arrival and on leaving. */
function shots(aspect: number): [Shot, Shot][] {
  const tall = aspect < TALL
  const site = (i: number): [Shot, Shot] => {
    const left = i !== 1
    const dist = tall ? 3.72 / aspect : aspect < 1.5 ? 6 : 5.1
    const at = (d: number, scroll: number): Shot => ({
      // On a phone the third site is seen from nearer the middle of the room, or
      // the second one would stand in the way.
      ...facing(i, d, tall && i === 2 ? -0.3 : left ? 0.1 : -0.1, 1.32, tall ? SQUEEZE : 1),
      fov: tall ? 40 : 34,
      shift: tall ? [0, 0.3] : [left ? -0.42 : 0.42, 0],
      lit: [...[0, 1, 2].map((k) => (k === i ? 1 : 0.01)), 0.34] as Shot['lit'],
      scroll: [0, 1, 2].map((k) => (k < i ? 1 : k === i ? scroll : 0.08)) as Shot['scroll'],
    })
    return [at(dist, 0.08), at(dist * 0.95, 0.9)]
  }
  const tan = Math.tan(Math.PI / 10)
  const door = (d: number): Shot => ({
    pos: [0, 1.7, DOOR_Z + d],
    at: [0, 1.7, DOOR_Z],
    fov: 36,
    shift: [0, 0],
    lit: [0, 0, 0.12, 1],
    scroll: [1, 1, 1],
  })
  const entrance: Shot = {
    pos: tall ? [0, 1.45, 8.6] : [0, 1.3, 6.4],
    at: [0, 1.45, 0],
    fov: tall ? 46 : 42,
    shift: tall ? [0, aspect > 0.52 ? -0.52 : -0.42] : [0, -0.48],
    lit: [1, 1, 1, 1],
    scroll: [0.12, 0.1, 0.06],
  }
  const inside = door(Math.min(1.8, 1.15 / (tan * aspect)))
  return [
    [entrance, entrance],
    site(0),
    site(1),
    site(2),
    [door(tall ? 1.6 / (tan * aspect) : 7.4), door(tall ? 1.55 / (tan * aspect) : 7.1)],
    [inside, inside],
  ]
}

function pose(all: [Shot, Shot][], at: number): Shot {
  for (let i = 0; i < STOPS.length; i++) {
    const [arrive, leave] = STOPS[i]
    if (at > leave) continue
    if (at >= arrive) return between(all[i][0], all[i][1], (at - arrive) / (leave - arrive))
    return between(all[i - 1][1], all[i][0], ramp(at, STOPS[i - 1][1], arrive))
  }
  return all[STOPS.length - 1][1]
}

function Poster() {
  return (
    <picture>
      <source media="(max-aspect-ratio: 19/20)" srcSet="/images/gallery/entrance-tall.webp" />
      <img
        src="/images/gallery/entrance-wide.webp"
        srcSet="/images/gallery/entrance-wide-1280.webp 1280w, /images/gallery/entrance-wide.webp 2400w"
        sizes="max(100vw, 233vh)"
        alt="A dark room with our websites for The Brick, Chi Hao and Virtue Trustee standing in it as tall lit screens"
        // React 18 only knows the lower-case spelling.
        {...{ fetchpriority: 'high' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </picture>
  )
}

function Opening({ onWalk }: { onWalk?: () => void }) {
  return (
    <Container className="relative flex h-full flex-col items-center pt-[max(92px,11.5svh)] text-center md:pt-[max(108px,15.5svh)]">
      <h1 className="display text-[clamp(37px,min(10.6vw,7.2svh),64px)] md:text-[clamp(44px,min(6.1vw,11.5svh),124px)]">
        Website development <br className="hidden md:block" />
        for Malaysian businesses
      </h1>
      <p className="mt-4 max-w-[33em] text-pretty text-white/75 max-md:text-[16px] max-md:leading-[1.5] md:mt-6 md:text-[20px]">
        We design it, write it and build it, then set it up so people find you on Google. {nb('Fixed prices from RM 1,500.')}
      </p>
      <div className="mt-6 flex items-center justify-center gap-2.5 max-md:[&>*]:h-[50px] max-md:[&>*]:px-5 max-md:[&>*]:text-[16px] md:mt-8 md:gap-3">
        <Btn to={whatsappLink()}>WhatsApp us</Btn>
        {onWalk ? (
          <button type="button" onClick={onWalk} className={btn('glass')}>
            See our work
            <Arrow className="rotate-90" />
          </button>
        ) : (
          <Btn to="/work" look="glass">
            See our work
          </Btn>
        )}
      </div>
    </Container>
  )
}

function Caption({ p }: { p: (typeof cases)[number] }) {
  return (
    <>
      <h3 className="display text-[clamp(30px,8.4vw,40px)] lg:text-[clamp(40px,4.1vw,68px)]">{p.name}</h3>
      <p className="mt-2 text-white/60 first-letter:uppercase lg:mt-4 lg:text-[19px]">{p.what}</p>
      <p className="mt-3 max-w-[27em] text-pretty text-white/85 max-lg:text-[16px] max-lg:leading-[1.5] lg:mt-6 lg:text-[19px]">{p.short}</p>
      {p.url && (
        <ArrowLink to={p.url} className="mt-4 text-white lg:mt-7">
          Visit {p.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}
        </ArrowLink>
      )}
    </>
  )
}

/** For people who ask for less movement, and browsers that can't draw the room. */
function Still() {
  return (
    <section className="mb-24 bg-night text-white md:mb-40">
      <div className="relative h-[100svh] min-h-[620px] overflow-hidden">
        <Poster />
        <div className="absolute inset-0">
          <Opening />
        </div>
      </div>
      <Container className="space-y-20 py-20 md:space-y-28 md:py-28">
        {cases.map((p) => (
          <div key={p.name} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <Pic id={p.cover} alt={`The ${p.name} website`} sizes="(min-width: 1024px) 46vw, 92vw" className="block h-auto w-full rounded-card" />
            <div>
              <Caption p={p} />
            </div>
          </div>
        ))}
      </Container>
    </section>
  )
}

export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const words = useRef<(HTMLDivElement | null)[]>([])
  const white = useRef<HTMLDivElement>(null)
  const [walk, setWalk] = useState(true)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setWalk(false)
      return
    }
    const root = section.current!
    const el = canvas.current!
    let gallery: Gallery | undefined
    let all = shots(1.6)
    let raf = 0
    let alive = true
    let seen = true
    let now = -1
    let last = 0
    let scale = 1
    let slow = 0
    let dirty = true
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const target = () => Math.min(LENGTH, Math.max(0, -root.getBoundingClientRect().top / window.innerHeight))

    const place = (i: number, show: number, transform: string) => {
      const w = words.current[i]
      if (!w) return
      w.style.opacity = show.toFixed(3)
      w.style.transform = transform
      w.style.visibility = show < 0.01 ? 'hidden' : 'visible'
    }

    const size = () => {
      const { clientWidth: w, clientHeight: h } = el
      if (!w || !h) return
      all = shots(w / h)
      // Never more pixels than a mid-range laptop can redraw 60 times a second.
      const most = w < 700 ? 1.15e6 : 2.3e6
      const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(most / (w * h))) * scale
      gallery?.resize(w * ratio, h * ratio, w / h < TALL ? SQUEEZE : 1)
      dirty = true
    }

    const frame = (time: number) => {
      raf = seen && alive ? requestAnimationFrame(frame) : 0
      const dt = Math.min(0.1, (time - last) / 1000 || 0.016)
      last = time
      const to = target()
      const before = now
      now = now < 0 ? to : now + (to - now) * (1 - Math.exp(-dt * 10))
      if (Math.abs(to - now) < 0.0004) now = to
      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 4))
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 4))
      const swaying = Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.002
      // At the entrance the sites keep scrolling slowly by themselves.
      const idle = 1 - ramp(now, 0.1, 0.6)
      if (!dirty && now === before && !swaying && idle === 0) return
      dirty = false

      const shot = pose(all, now)
      place(0, 1 - ramp(now, 0.12, 0.45), `translate3d(0,${(-now * 90).toFixed(1)}px,0)`)
      for (let i = 1; i <= 3; i++) {
        const [arrive, leave] = STOPS[i]
        const show = ramp(now, arrive - 0.2, arrive) * (1 - ramp(now, leave, leave + 0.18))
        place(i, show, `translate3d(0,${((1 - show) * (now < arrive ? 36 : -24)).toFixed(1)}px,0)`)
      }
      // The words on the blank screen grow with it as you walk in.
      const [near, leaving] = STOPS[4]
      const grown = (all[4][0].pos[2] - DOOR_Z) / (shot.pos[2] - DOOR_Z)
      place(4, ramp(now, near - 0.25, near) * (1 - ramp(now, leaving, leaving + 0.26)), `scale(${grown.toFixed(4)})`)

      // The page below is white, so this has to be too, even if the room never loaded.
      if (white.current) white.current.style.opacity = (gallery ? ramp(now, 4.58, 4.7) : ramp(now, 3.7, 4)).toFixed(3)

      if (!gallery) return
      shot.scroll = shot.scroll.map((v, i) => clamp(v + idle * 0.1 * (1 - Math.cos(time / 5200 + i * 1.7)))) as Shot['scroll']
      const sway = 0.35 * idle + 0.12
      shot.pos = [shot.pos[0] + pointer.x * sway, shot.pos[1] - pointer.y * sway * 0.35, shot.pos[2]]
      gallery.draw(shot)

      // Too slow for this computer: draw fewer pixels, twice at most.
      slow = dt > 0.026 && dt < 0.09 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 24 && scale > 0.65) {
        scale *= 0.8
        slow = 0
        size()
      }
    }

    const wake = () => {
      if (raf || !alive || !seen) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      wake()
    })
    io.observe(root)
    const ro = new ResizeObserver(size)
    ro.observe(el)
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (hasFinePointer()) window.addEventListener('pointermove', onMove, { passive: true })
    const onLost = (e: Event) => {
      e.preventDefault()
      gallery = undefined
      setDrawn(false)
    }
    el.addEventListener('webglcontextlost', onLost)

    // The room loads after the page itself, with a still picture in its place.
    const open = async () => {
      try {
        const g = new Gallery(el)
        const sharp = window.innerWidth >= 700
        await g.load(['brick', 'chihao', 'virtue'].map((n) => `/images/gallery/${n}-${sharp ? 1280 : 720}.webp`))
        if (!alive) return g.destroy()
        gallery = g
        size()
        requestAnimationFrame(() => alive && setDrawn(true))
      } catch {
        if (alive) setWalk(false)
      }
    }
    const soon = setTimeout(open, 250)

    return () => {
      alive = false
      clearTimeout(soon)
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('webglcontextlost', onLost)
      gallery?.destroy()
    }
  }, [])

  if (!walk) return <Still />

  const start = () => window.scrollTo({ top: section.current!.offsetTop + window.innerHeight * (STOPS[1][0] + 0.03), behavior: 'smooth' })
  const word = (i: number) => (el: HTMLDivElement | null) => {
    words.current[i] = el
  }

  return (
    <section ref={section} className="relative bg-night text-white" style={{ height: `${(LENGTH + 1) * 100}vh`, marginBottom: `${-OVERLAP * 100}vh` }}>
      <div className="sticky top-0 h-[100lvh] overflow-hidden">
        <Poster />
        <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${drawn ? '' : 'opacity-0'}`} />

        <div ref={white} className="absolute inset-0 bg-white opacity-0" />

        <div className="absolute inset-x-0 top-0 h-[100svh]">
          <div ref={word(0)} className="absolute inset-0">
            <Opening onWalk={start} />
          </div>
          <h2 className="sr-only">Websites we have designed and built</h2>
          {cases.map((p, i) => (
            <div key={p.name} ref={word(i + 1)} className="invisible absolute inset-0 opacity-0">
              <div className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-night via-night/75 via-60% to-transparent lg:hidden" />
              <Container className="relative flex h-full items-end pb-[max(28px,5svh)] lg:items-center lg:pb-0">
                <div className={`max-lg:max-w-[34em] max-lg:pr-10 lg:w-[38%] ${i === 1 ? '' : 'lg:ml-auto'}`}>
                  <Caption p={p} />
                </div>
              </Container>
            </div>
          ))}
        </div>

        <div ref={word(4)} className="invisible absolute inset-0 grid place-items-center text-center text-ink opacity-0">
          <div>
            <p className="display text-[clamp(32px,9.4vw,46px)] lg:text-[clamp(44px,min(4.2vw,8svh),72px)]">
              This one’s
              <br />
              empty.
            </p>
            <p className="mt-4 text-[18px] lg:mt-6 lg:text-[21px]">It’s for your website.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
