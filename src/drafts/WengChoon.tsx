import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Helmet } from 'react-helmet-async'
import { useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { spots, type RackId } from './wengChoonRims'
import { langs, reviews, shops, sizes, text, type Brand, type Lang, type Size } from './wengChoonText'

// A draft for Weng Choon Auto, shown to them by link before they decide. It's
// noindexed and nothing on our own site links to it.
const PATH = '/draft/weng-choon-auto'
const IMG = '/images/draft/weng-choon'
const SIGN_FONT = '/fonts/weng-choon-sign.woff2'
const EMAIL = 'wengchoonauto@gmail.com'
const FACEBOOK = 'https://www.facebook.com/wengchoonauto/'

const wa = (message: string) => `https://wa.me/60127229185?text=${encodeURIComponent(message)}`
const maps = (place: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`

// The blue follows their signboard, a little lighter.
const wrap = 'mx-auto w-full max-w-[1480px] px-5 md:px-10'
// Chinese needs no tight spacing, and only breaks lines at punctuation.
const zh = '[&:lang(zh)]:tracking-normal [&:lang(zh)]:[word-break:keep-all]'
const h2 = `text-balance text-[clamp(34px,4.2vw,62px)] font-semibold leading-[1.05] tracking-[-0.035em] ${zh}`
const button = 'inline-flex min-h-[54px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 text-[17px] font-semibold transition-colors'
const blue = `${button} bg-[#2A66D9] text-white hover:bg-[#1F53B8]`
const field = 'h-[56px] w-full min-w-0 rounded-xl border border-[#C9D3E6] bg-white px-3.5 pt-[18px] text-[16px] md:px-4 md:pt-0 text-[#0B1220] placeholder:text-[#5C6880] focus:border-[#2A66D9] focus:outline-none focus:ring-1 focus:ring-[#2A66D9] md:h-[54px] md:text-[17px]'

const fieldLabel = 'pointer-events-none absolute left-3.5 top-[7px] z-10 text-[13px] leading-none text-[#45506A] md:static md:mb-2 md:block md:text-[16px] md:font-medium md:leading-normal md:text-[#0B1220]'

const LangContext = createContext<Lang>('en')
const useText = () => text[useContext(LangContext)]

const External = ({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) => (
  <a href={href} target="_blank" rel="noreferrer" className={className} aria-label={label}>
    {children}
  </a>
)

// The company name the way it's painted on their signboards: heavy and slanted.
const Name = ({ className = '' }: { className?: string }) => (
  <span className={`block whitespace-nowrap [font-family:'WC_Sign','UPWRD_Sans',sans-serif] font-extrabold uppercase italic tracking-[-0.01em] [font-stretch:88%] ${className}`}>Weng Choon</span>
)

function LanguageMenu({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  const t = text[lang]
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const away = (e: Event) => !box.current?.contains(e.target as Node) && setOpen(false)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  return (
    <div ref={box} className="relative">
      <button type="button" aria-expanded={open} aria-label={`${t.nav.language}: ${langs.find((l) => l.id === lang)!.name}`} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2 text-[16px] font-semibold md:gap-2 md:text-[18px] xl:text-[20px]">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" />
        </svg>
        {langs.find((l) => l.id === lang)!.label}
        <svg aria-hidden="true" viewBox="0 0 12 8" className={`h-2 w-3 transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul className={`absolute left-1/2 top-full mt-1.5 w-[168px] whitespace-nowrap -translate-x-1/2 rounded-2xl bg-white p-1.5 text-[17px] text-[#0B1220] shadow-[0_12px_40px_rgba(7,19,49,0.28)] transition-[opacity,transform,visibility] duration-200 md:mt-4 md:w-[200px] ${open ? 'visible opacity-100' : 'invisible -translate-y-1.5 opacity-0'}`}>
        {langs.map((l) => (
          <li key={l.id}>
            <button
              type="button"
              lang={l.id}
              aria-pressed={lang === l.id}
              onClick={() => {
                onChange(l.id)
                setOpen(false)
              }}
              className={`flex min-h-12 w-full items-center rounded-xl px-3.5 text-left md:px-4 transition-colors ${lang === l.id ? 'bg-[#EDF2FA] font-semibold text-[#2A66D9]' : 'font-medium hover:bg-[#F3F6FB]'}`}
            >
              {l.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const navLinks = ['rims', 'tyres', 'reviews', 'branches'] as const

function Header({ lang, onLang, menu, setMenu }: { lang: Lang; onLang: (l: Lang) => void; menu: boolean; setMenu: (open: boolean) => void }) {
  const t = text[lang]
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 60)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  useEffect(() => {
    if (!menu) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    const wide = window.matchMedia('(min-width: 1024px)')
    const close = () => wide.matches && setMenu(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    wide.addEventListener('change', close)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', key)
      wide.removeEventListener('change', close)
    }
  }, [menu, setMenu])

  const solid = scrolled && !menu
  return (
    <>
      <header className={`sticky top-0 z-50 -mb-[76px] transition-colors duration-300 md:-mb-[104px] ${solid ? 'bg-white text-[#0B1220] shadow-[0_1px_0_#DCE3EF]' : 'text-white'}`}>
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-2 md:h-[104px] md:gap-6`}>
          <a href="#top" onClick={() => setMenu(false)} className="block shrink-0 leading-none">
            <Name className={`text-[29px] leading-none max-[359px]:text-[25px] md:text-[42px] ${solid ? 'text-[#2B6FF5]' : ''}`} />
            <span className="mt-1 block whitespace-nowrap text-[11.5px] font-semibold leading-none tracking-[-0.005em] max-[359px]:text-[10px] md:mt-2 md:text-[16.5px]">Auto Services & Tyre Sdn. Bhd.</span>
          </a>

          <nav aria-label="Menu" className="hidden items-center gap-6 text-[18px] font-medium lg:flex xl:gap-10 xl:text-[20px]">
            {navLinks.map((id) => (
              <a key={id} href={`#${id}`} className="group relative py-3">
                {t.nav[id]}
                <span className="absolute inset-x-0 bottom-2 h-0.5 origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-0 sm:gap-1 md:gap-4">
            <LanguageMenu lang={lang} onChange={onLang} />
            <a href="#contact" className={`hidden min-h-[52px] items-center rounded-full px-6 text-[18px] font-semibold transition-colors md:inline-flex xl:min-h-14 xl:px-7 xl:text-[20px] ${solid ? 'bg-[#2A66D9] text-white hover:bg-[#1F53B8]' : 'bg-white text-[#0B2A6B] hover:bg-[#DDE7FB]'}`}>
              {t.nav.contact}
            </a>
            <button type="button" aria-expanded={menu} aria-label={menu ? t.nav.close : t.nav.open} onClick={() => setMenu(!menu)} className="-mr-2 grid h-11 w-11 place-items-center lg:hidden">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d={menu ? 'M5 5l14 14M19 5L5 19' : 'M3 8h18M3 16h18'} />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#2A66D9] px-5 pb-8 pt-[120px] text-white transition-[opacity,visibility] duration-300 md:px-10 lg:hidden ${menu ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <nav aria-label="Menu" className="flex flex-col">
          {navLinks.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className={`border-b border-white/25 py-4 text-[34px] font-semibold leading-tight tracking-[-0.03em] ${zh}`}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <a href="#contact" onClick={() => setMenu(false)} className={`${button} mt-8 bg-white text-[#0B2A6B]`}>
          {t.nav.contact}
        </a>
        <a href="tel:+60127229185" className="mt-6 text-center text-[19px] font-medium">
          012-722 9185
        </a>
      </div>
    </>
  )
}

// A picture for wide screens and another for phones held upright.
const Scene = ({ name, className = '' }: { name: string; className?: string }) => (
  <picture>
    <source media="(max-aspect-ratio: 4/5)" srcSet={`${IMG}/hero-tall-${name}.webp`} />
    <img src={`${IMG}/hero-wide-${name}.webp`} alt="" decoding="sync" className={`absolute inset-0 h-full w-full wc-scene ${className}`} />
  </picture>
)

// The small movements, then the hero layout. Screens taller than 4:5 get the tall scene, with the words above the wheel.
// Wider ones get the wheel on the right and the words on the left half.
const CSS = `
@keyframes wc-show{from{opacity:0}to{opacity:1}}
.wc-wait{opacity:0;animation:wc-show .5s 2.6s forwards}
.wc-fade{animation:wc-show .5s both}
@media (max-aspect-ratio:4/5),(prefers-reduced-motion:reduce){.wc-wait{opacity:1;animation:none}}
@media screen and (prefers-reduced-motion:no-preference){[data-fade]{transition:opacity .7s ease,transform .7s cubic-bezier(.16,1,.3,1)}[data-fade=off]{opacity:0;transform:translateY(24px)}}
@keyframes wc-turn{from{opacity:0;transform:rotate(-120deg) scale(.8)}}
.wc-hero{min-height:max(calc(100svh - 37px),640px)}
.wc-hero h1{font-size:clamp(40px,5.1vw,88px)}
.wc-words>div{max-width:50%}
.wc-scene{object-fit:cover;object-position:75% 35%}
@media (max-aspect-ratio:5/4){.wc-scene{object-position:55% 35%}}
@media (max-aspect-ratio:4/5){
.wc-hero{min-height:max(calc(100svh - 37px),800px)}
.wc-hero h1{font-size:clamp(30px,9.6vw,64px)}
.wc-words{justify-content:flex-start;padding-top:clamp(106px,16vw,170px)}
.wc-words>div{max-width:none}
.wc-scene{object-position:70% 100%}
}
@media (max-aspect-ratio:4/5) and (min-width:700px){.wc-hero h1{font-size:58px}.wc-scene{height:calc(100% + 104px)}}`

// Runs from the page's HTML, before the site's code has loaded, so the film is
// already here when the hero needs it.
const EARLY_FILM = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let f=matchMedia('(max-aspect-ratio: 4/5)').matches?'tall':'wide';window.wcFilm={name:f,url:fetch('${IMG}/hero-'+f+'.mp4').then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b)).catch(()=>'')}}`

// Where the back of the tyre is in the wide film, as a share of its width: every
// fourth frame from the 14th, at 30 frames a second.
const TYRE_BACK = [0, 0.067, 0.144, 0.217, 0.283, 0.347, 0.403, 0.452, 0.494, 0.527, 0.552, 0.571, 0.581, 0.585]

// Uncovers the words behind the rolling wheel, so the two never overlap.
function uncover(film: HTMLVideoElement, words: HTMLElement) {
  const frame = film.currentTime * 30
  const step = Math.min(Math.max((frame - 14) / 4, 0), TYRE_BACK.length - 1)
  const from = TYRE_BACK[Math.floor(step)]
  const share = from + (TYRE_BACK[Math.ceil(step)] - from) * (step % 1)
  const a = film.getBoundingClientRect()
  const b = words.getBoundingClientRect()
  const width = Math.max(a.width, a.height * 1.92)
  const left = a.left + (a.width - width) * (parseFloat(getComputedStyle(film).objectPosition) / 100)
  // the wheel slows down at the end; the words don't wait for it
  const x = left + share * width - b.left + Math.max(0, frame - 44) * 8
  const done = film.ended || !film.isConnected || x > b.width + 90
  const mask = done ? '' : `linear-gradient(90deg,#000 ${x - 90}px,transparent ${x - 6}px)`
  words.style.setProperty('-webkit-mask-image', mask)
  words.style.setProperty('mask-image', mask)
  if (!done) requestAnimationFrame(() => uncover(film, words))
}

// The hero opens on the empty blue room, so the wait for the film never shows.
// The wheel rolls in once and uncovers the words. The end picture then comes up
// under the film and the film fades away: phones empty a video that has been
// scrolled out of sight, and a picture always comes back. If the film stops early,
// can't play, or the visitor asked for less motion, they get the picture at once.
function Hero() {
  const t = useText()
  const [film, setFilm] = useState('')
  const [ended, setEnded] = useState(false)
  const [still, setStill] = useState(false)
  const [words, setWords] = useState<'wait' | 'fade' | 'shown'>('wait')
  const started = useRef(false)
  const wordsBox = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLElement>(null)

  useEffect(() => {
    let gone = false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.scrollY > window.innerHeight) {
      setStill(true)
      setWords('shown')
      return
    }
    const name = window.matchMedia('(max-aspect-ratio: 4/5)').matches ? 'tall' : 'wide'
    const early = (window as { wcFilm?: { name: string; url: Promise<string> } }).wcFilm
    if (name === 'tall') setWords('shown')
    Promise.resolve(early?.name === name ? early.url : '').then((url) => !gone && setFilm(url || `${IMG}/hero-${name}.mp4`))
    const slow = window.setTimeout(() => setWords((w) => (w === 'wait' ? 'fade' : w)), 1200)
    const late = window.setTimeout(() => !started.current && setStill(true), 3500)
    const away = new IntersectionObserver(([e]) => !e.isIntersecting && setStill(true))
    away.observe(hero.current!)
    return () => {
      gone = true
      away.disconnect()
      window.clearTimeout(slow)
      window.clearTimeout(late)
    }
  }, [])

  return (
    <section ref={hero} id="top" className="wc-hero relative flex overflow-hidden bg-[#1746B4] text-white">
      <script dangerouslySetInnerHTML={{ __html: EARLY_FILM }} />
      <Scene name="start" />
      <Scene name="end" className={`transition-opacity duration-300 ${ended || still ? 'opacity-100' : 'opacity-0'}`} />
      {film && !still && (
        <video
          key={film}
          src={film}
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={(e) => {
            started.current = true
            if (words !== 'wait' || !wordsBox.current) return
            uncover(e.currentTarget, wordsBox.current)
            setWords('shown')
          }}
          onPause={(e) => !e.currentTarget.ended && setStill(true)}
          onEnded={() => {
            const pictures = hero.current?.querySelectorAll<HTMLImageElement>('picture img')
            pictures?.[1].decode().then(() => setEnded(true), () => {})
          }}
          onTransitionEnd={() => setStill(true)}
          onError={() => setStill(true)}
          className={`absolute inset-0 h-full w-full wc-scene transition-opacity delay-300 duration-500 ${ended ? 'opacity-0' : ''}`}
        />
      )}

      <div className={`${wrap} wc-words relative flex flex-col justify-center pb-16 pt-[120px]`}>
        <div ref={wordsBox} className={words === 'shown' ? '' : `wc-${words}`}>
          <h1 className={`text-balance font-semibold leading-[1.02] tracking-[-0.04em] [&:lang(zh)]:leading-[1.15] ${zh}`}>{t.hero.title}</h1>
          <p className="mt-4 max-w-[30em] text-[17px] leading-[1.45] text-white/90 md:mt-7 md:text-[20px]">{t.hero.text}</p>
          <div className="mt-6 flex flex-wrap gap-2.5 md:mt-10 md:gap-3">
            <a href="#rims" className={`${button} bg-white text-[#0B2A6B] hover:bg-[#DDE7FB] max-md:!px-[18px] max-md:!text-[16px] md:!px-8`}>
              {t.hero.rims}
            </a>
            <a href="#tyres" className={`${button} border border-white/60 hover:border-white hover:bg-white/10 max-md:!px-[18px] max-md:!text-[16px] md:!px-8`}>
              {t.hero.tyres}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

const Chevron = ({ className = '' }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 12 8" className={`pointer-events-none absolute top-1/2 h-2 w-3 -translate-y-1/2 ${className}`}>
    <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const racks: RackId[] = ['a', 'b', 'c']
const rimCount = racks.reduce((n, r) => n + spots[r].length, 0)

function Rims({ onScreen }: { onScreen: (here: boolean) => void }) {
  const t = useText()
  const [picked, setPicked] = useState<{ rack: RackId; n: number }>({ rack: 'a', n: 4 })
  const [car, setCar] = useState('')
  const [brand, setBrand] = useState<Brand>('')
  const section = useRef<HTMLElement>(null)

  // The WhatsApp message carries a link back to the same rim, so the shop
  // sees which one the customer means.
  useEffect(() => {
    const [, rack, n] = /^([abc])(\d+)$/.exec(new URLSearchParams(window.location.search).get('rim') ?? '') ?? []
    if (!rack || !spots[rack as RackId][Number(n) - 1]) return
    setPicked({ rack: rack as RackId, n: Number(n) })
    document.getElementById(`rack-${rack}`)?.scrollIntoView({ block: 'start', inline: 'center' })
  }, [])

  useEffect(() => {
    if (!section.current) return
    const watch = new IntersectionObserver(([e]) => onScreen(e.isIntersecting), { rootMargin: '0px 0px -25% 0px' })
    watch.observe(section.current)
    return () => watch.disconnect()
  }, [onScreen])

  const id = `${picked.rack}${picked.n}`
  const link = `https://upwrdstudio.com${PATH}?rim=${id}`
  const ask = wa(`${t.rims.message(picked.n, t.rims.racks[picked.rack], car.trim(), brand)}\n\n${link}`)

  return (
    <section ref={section} id="rims" className="!scroll-mt-[-2.75rem] pt-16 md:pt-28">
      <div data-fade="" className={`${wrap} mb-8 grid gap-4 md:mb-12 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-10`}>
        <h2 className={h2}>{t.rims.title}</h2>
        <p className="max-w-[32em] text-[17px] text-[#45506A] md:justify-self-end md:text-[19px]">{t.rims.text(rimCount)}</p>
      </div>

      <div data-fade="" className="mx-auto flex max-w-[1480px] snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:gap-5 md:overflow-visible md:px-10">
        {racks.map((rack) => {
          const here = rack === picked.rack
          const spot = here ? spots[rack][picked.n - 1] : null
          return (
            <div key={rack} id={`rack-${rack}`} className="w-[84vw] max-w-[440px] shrink-0 snap-start md:w-auto md:max-w-none md:flex-1">
              <p className="mb-3 flex items-baseline justify-between gap-3 md:mb-4">
                <span className={`text-[20px] font-semibold tracking-[-0.02em] lg:text-[24px] ${zh}`}>{t.rims.racks[rack]}</span>
                <span className="whitespace-nowrap text-[15px] text-[#45506A] md:max-xl:hidden xl:text-[16px]">{t.rims.count(spots[rack].length)}</span>
              </p>
              <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px]">
                <img src={`${IMG}/rack-${rack}.webp`} alt="" width={1120} height={1400} className="block aspect-[4/5] w-full object-cover" />
                <svg aria-hidden="true" viewBox="0 0 100 125" className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${here ? 'opacity-100' : 'opacity-0'}`}>
                  <mask id={`dim-${rack}`}>
                    <rect width="100" height="125" fill="#fff" />
                    {spot && <ellipse cx={spot[0]} cy={spot[1]} rx={spot[2] + 0.6} ry={spot[3] + 0.6} transform={`rotate(${spot[4]} ${spot[0]} ${spot[1]})`} fill="#000" />}
                  </mask>
                  <rect width="100" height="125" fill="#071331" opacity="0.55" mask={`url(#dim-${rack})`} />
                  {spot && <ellipse cx={spot[0]} cy={spot[1]} rx={spot[2] + 0.8} ry={spot[3] + 0.8} transform={`rotate(${spot[4]} ${spot[0]} ${spot[1]})`} fill="none" stroke="#fff" strokeWidth="0.8" />}
                </svg>
                {spots[rack].map(([x, y, rx, ry, tilt], i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`${t.rims.rim(i + 1)}, ${t.rims.racks[rack]}`}
                    aria-pressed={here && picked.n === i + 1}
                    onClick={() => setPicked({ rack, n: i + 1 })}
                    className="absolute rounded-[50%] transition-shadow focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-0 focus-visible:outline-white md:hover:shadow-[0_0_0_3px_rgba(255,255,255,0.9)]"
                    style={{ left: `${x - rx}%`, top: `${((y - ry) / 125) * 100}%`, width: `${rx * 2}%`, height: `${((ry * 2) / 125) * 100}%`, rotate: `${tilt}deg` }}
                  />
                ))}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(7,19,49,0.12)]" />
              </div>
            </div>
          )
        })}
      </div>

      {/* The rim they picked. On a phone it stays at the bottom while the racks are on screen. */}
      <div className="sticky bottom-0 z-30 mt-4 md:static md:mx-auto md:mt-5 md:max-w-[1480px] md:px-10">
        <div className="grid grid-cols-[64px_1fr] items-center gap-x-4 gap-y-3 bg-white px-5 py-4 shadow-[0_-10px_30px_rgba(7,19,49,0.14)] md:grid-cols-[auto_1fr] md:gap-x-10 md:gap-y-6 md:rounded-[24px] md:bg-[#EDF2FA] md:p-8 md:shadow-none lg:p-10">
          <img key={id} src={`${IMG}/rim/${id}.webp`} alt="" width={480} height={480} className="block h-16 w-16 motion-safe:animate-[wc-turn_0.7s_cubic-bezier(0.16,1,0.3,1)] md:row-span-2 md:h-[200px] md:w-[200px] lg:h-[220px] lg:w-[220px]" />
          <p aria-live="polite" className="md:self-end">
            <span className={`block text-[24px] font-semibold leading-tight tracking-[-0.03em] md:text-[44px] md:leading-none ${zh}`}>{t.rims.rim(picked.n)}</span>
            <span className="block text-[15px] text-[#45506A] md:mt-2.5 md:text-[19px]">{t.rims.racks[picked.rack]}</span>
          </p>
          <div className="col-span-2 grid grid-cols-2 gap-2.5 md:col-span-1 md:gap-4 md:self-start lg:grid-cols-[1fr_1fr_auto] lg:items-end">
            <label className="relative block">
              <span className={fieldLabel}>{t.rims.car}</span>
              <input value={car} onChange={(e) => setCar(e.target.value)} maxLength={40} placeholder={t.rims.carHint} className={field} />
            </label>
            <label className="relative block">
              <span className={fieldLabel}>{t.rims.brand}</span>
              <span className="relative block">
                <select value={brand} onChange={(e) => setBrand(e.target.value as Brand)} className={`${field} cursor-pointer appearance-none truncate !pr-9`}>
                  {(Object.keys(t.brands) as Brand[]).map((b) => (
                    <option key={b} value={b}>
                      {t.brands[b]}
                    </option>
                  ))}
                </select>
                <Chevron className="right-4" />
              </span>
            </label>
            <External href={ask} className={`${blue} col-span-2 !min-h-[50px] md:!min-h-[54px] lg:col-span-1`}>
              <WhatsAppIcon className="h-5 w-5" />
              {t.rims.ask}
            </External>
          </div>
        </div>
      </div>
    </section>
  )
}

// Moves a number to its new value over half a second.
function useSlide(target: number) {
  const still = useReducedMotion()
  const [value, setValue] = useState(target)
  const now = useRef(target)
  useEffect(() => {
    if (now.current === target) return
    const from = now.current
    const start = performance.now()
    let frame = 0
    const step = (time: number) => {
      const k = still ? 1 : Math.min(1, Math.max(0, time - start) / 500)
      now.current = from + (target - from) * (1 - (1 - k) ** 3)
      setValue(now.current)
      if (k < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, still])
  return value
}

const sidewall = (s: Size) => Math.round((s.width * s.profile) / 100)

// The chosen tyre drawn from its real measurements in millimetres, from the
// side and from the front, both standing on the same ground.
function TyreDrawing({ size, brand }: { size: Size; brand: string }) {
  const t = useText()
  const id = useId()
  const width = useSlide(size.width)
  const wall = useSlide((size.width * size.profile) / 100)
  const rimR = useSlide((size.rim * 25.4) / 2)
  const R = rimR + wall
  const D = R * 2

  // The view zooms out less than the tyre grows, so a bigger tyre looks bigger.
  const content = D + width + 290
  const box = content + 0.35 * Math.max(0, 1420 - content)
  const boxH = box * 0.77
  const u = box / 100
  const ground = boxH - 13 * u
  const cx = (box - content) / 2 + 60 + R
  const cy = ground - R
  const gap = cx + R + 85
  const tx = cx + R + 170 + width / 2
  const line = { stroke: '#fff', strokeWidth: 0.22 * u, fill: 'none' }
  const label = { fontSize: `calc(${u}px * var(--label))` }
  const tick = 1.1 * u
  const wallText = rimR + wall * 0.5
  const letters = Math.min(wall * 0.44, 46)
  const name = `${size.width}/${size.profile} R${size.rim}`

  // Tread cuts sit evenly around the tyre, so they bunch up at the top and bottom.
  const cuts = Array.from({ length: 27 }, (_, i) => ((i - 13) / 13.6) * (Math.PI / 2))
  const treadW = width * 0.94

  return (
    <svg viewBox={`0 0 ${box} ${boxH}`} role="img" aria-label={t.tyres.drawing(name)} className="block h-auto w-full [--label:4] md:[--label:2.9] lg:[--label:3.2] xl:[--label:2.6]">
      <defs>
        <radialGradient id={`${id}wall`} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={R}>
          <stop offset={rimR / R} stopColor="#0b0c0f" />
          <stop offset={(rimR + wall * 0.45) / R} stopColor="#26282e" />
          <stop offset={(rimR + wall * 0.88) / R} stopColor="#17181c" />
          <stop offset="1" stopColor="#0b0c0f" />
        </radialGradient>
        <linearGradient id={`${id}tread`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#08090b" />
          <stop offset="0.3" stopColor="#26282d" />
          <stop offset="0.6" stopColor="#1c1e22" />
          <stop offset="1" stopColor="#060709" />
        </linearGradient>
        <clipPath id={`${id}front`}>
          <rect x={tx - width / 2} y={ground - D} width={width} height={D} rx={Math.min(36, wall * 0.5)} />
        </clipPath>
        <path id={`${id}top`} d={`M ${cx - wallText + letters * 0.35} ${cy} A ${wallText - letters * 0.35} ${wallText - letters * 0.35} 0 0 1 ${cx + wallText - letters * 0.35} ${cy}`} />
        <path id={`${id}bottom`} d={`M ${cx - wallText - letters * 0.35} ${cy} A ${wallText + letters * 0.35} ${wallText + letters * 0.35} 0 0 0 ${cx + wallText + letters * 0.35} ${cy}`} />
      </defs>

      <line x1="0" x2={box} y1={ground} y2={ground} {...line} opacity="0.45" />

      <circle cx={cx} cy={cy} r={R} fill={`url(#${id}wall)`} />
      <circle cx={cx} cy={cy} r={R - 5} fill="none" stroke="#000" strokeWidth="10" strokeDasharray="7 11" opacity="0.7" />
      <circle cx={cx} cy={cy} r={rimR + wall * 0.88} fill="none" stroke="#000" strokeWidth="1.5" opacity="0.8" />
      <circle cx={cx} cy={cy} r={rimR} fill="#08090b" opacity="0.55" />
      <image href={`${IMG}/wheel-rim.webp`} x={cx - rimR * 1.03} y={cy - rimR * 1.03} width={rimR * 2.06} height={rimR * 2.06} />
      <g fill="#fff" textAnchor="middle" fontWeight="800" style={{ fontStretch: '110%', fontSize: `${letters}px`, letterSpacing: '0.06em' }}>
        <text fontStyle="italic" style={{ fontFamily: "'WC Sign'" }}>
          <textPath href={`#${id}top`} startOffset="50%">
            {brand}
          </textPath>
        </text>
        <text>
          <textPath href={`#${id}bottom`} startOffset="50%">
            {name}
          </textPath>
        </text>
      </g>

      <rect x={tx - width / 2} y={ground - D} width={width} height={D} rx={Math.min(36, wall * 0.5)} fill={`url(#${id}tread)`} />
      <g clipPath={`url(#${id}front)`}>
        {cuts.map((a) => {
          const y = cy - R * Math.sin(a)
          const w = treadW / 2
          const h = Math.cos(a)
          return (
            <path
              key={a}
              d={`M ${tx - w} ${y - 9 * h} L ${tx - w * 0.52} ${y + 5 * h} M ${tx + w} ${y + 9 * h} L ${tx + w * 0.52} ${y - 5 * h} M ${tx - w * 0.36} ${y + 6 * h} L ${tx - w * 0.06} ${y - 6 * h} M ${tx + w * 0.36} ${y - 6 * h} L ${tx + w * 0.06} ${y + 6 * h}`}
              stroke="#000"
              strokeWidth={1.5 + 4 * h}
            />
          )
        })}
        {[-0.44, 0, 0.44].map((k) => (
          <line key={k} x1={tx + k * treadW * 0.5} x2={tx + k * treadW * 0.5} y1={ground - D + 5} y2={ground - 5} stroke="#000" strokeWidth={width * 0.045} />
        ))}
      </g>

      {/* Measurements, one for each number in the size. */}
      <g {...line}>
        <path d={`M ${cx} ${cy - R} H ${gap + tick} M ${cx} ${cy - rimR} H ${gap + tick}`} opacity="0.5" strokeDasharray={`${0.6 * u} ${0.6 * u}`} />
        <path d={`M ${gap} ${cy - R} V ${cy - rimR} M ${gap - tick} ${cy - R} h ${tick * 2} M ${gap - tick} ${cy - rimR} h ${tick * 2}`} />
        <path d={`M ${cx - rimR} ${cy} V ${ground + 3.6 * u} M ${cx + rimR} ${cy} V ${ground + 3.6 * u}`} opacity="0.5" strokeDasharray={`${0.6 * u} ${0.6 * u}`} />
        <path d={`M ${cx - rimR} ${ground + 3.6 * u} H ${cx + rimR} M ${cx - rimR} ${ground + 3.6 * u - tick} v ${tick * 2} M ${cx + rimR} ${ground + 3.6 * u - tick} v ${tick * 2}`} />
        <path d={`M ${tx - width / 2} ${ground + 3.6 * u} H ${tx + width / 2} M ${tx - width / 2} ${ground + 3.6 * u - tick} v ${tick * 2} M ${tx + width / 2} ${ground + 3.6 * u - tick} v ${tick * 2}`} />
      </g>
      <g fill="#fff" textAnchor="middle" fontWeight="600">
        <text x={gap} y={cy - R - 2 * u} style={label}>
          {t.tyres.sidewall} {sidewall(size)} mm
        </text>
        <text x={cx} y={ground + 9.6 * u} style={label}>
          {t.tyres.rim} {size.rim} {t.tyres.inch}
        </text>
        <text x={tx} y={ground + 9.6 * u} style={label}>
          {t.tyres.width} {size.width} mm
        </text>
      </g>
    </svg>
  )
}

const nearest = (list: number[], n: number) => list.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a))
const unique = (list: number[]) => [...new Set(list)].sort((a, b) => a - b)

function Tyres() {
  const t = useText()
  const [size, setSize] = useState<Size>({ width: 185, profile: 55, rim: 15 })
  const [brand, setBrand] = useState<Exclude<Brand, ''>>('any')
  const [qty, setQty] = useState(4)

  // Width decides which profiles exist, and both decide which rims exist.
  const profilesFor = (width: number) => unique(sizes.filter((s) => s.width === width).map((s) => s.profile))
  const rimsFor = (width: number, profile: number) => unique(sizes.filter((s) => s.width === width && s.profile === profile).map((s) => s.rim))
  const pick = (part: Partial<Size>) =>
    setSize((old) => {
      const width = part.width ?? old.width
      const profile = part.profile ?? nearest(profilesFor(width), old.profile)
      const rim = part.rim ?? nearest(rimsFor(width, profile), old.rim)
      return { width, profile, rim }
    })

  const name = `${size.width}/${size.profile} R${size.rim}`
  const parts: { key: keyof Size; label: string; before: string; options: number[] }[] = [
    { key: 'width', label: t.tyres.width, before: '', options: unique(sizes.map((s) => s.width)) },
    { key: 'profile', label: t.tyres.profile, before: '/', options: profilesFor(size.width) },
    { key: 'rim', label: t.tyres.rim, before: 'R', options: rimsFor(size.width, size.profile) },
  ]
  const chip = (on: boolean) => `min-h-12 rounded-full border px-5 text-[17px] font-semibold transition-colors ${on ? 'border-white bg-white text-[#0B2A6B]' : 'border-white/55 hover:border-white hover:bg-white/10'}`

  return (
    <section id="tyres" className="mt-16 !scroll-mt-[-1.75rem] overflow-hidden bg-[#2A66D9] text-white md:mt-28">
      <div className={`${wrap} grid py-16 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16`}>
        <div data-fade="">
          <h2 className={h2}>{t.tyres.title}</h2>
          <p className="mt-4 max-w-[31em] text-[17px] text-white/90 md:mt-5 md:text-[19px]">{t.tyres.text}</p>
        </div>

        <div data-fade="" className="-mx-5 mt-6 min-w-0 self-center md:mx-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <TyreDrawing size={size} brand={brand === 'Toyo' || brand === 'Dunlop' ? brand.toUpperCase() : 'WENG CHOON'} />
        </div>

        <div data-fade="" className="min-w-0">
          <div className="mt-5 grid grid-cols-3 divide-x divide-[#DCE3EF] rounded-[20px] bg-white text-[#0B1220] md:mt-9">
            {parts.map((p) => (
              <label key={p.key} className="relative block rounded-[20px] pt-3.5 focus-within:ring-4 focus-within:ring-white/60 md:pt-5">
                <span className="block pl-4 text-[15px] font-medium text-[#45506A] md:pl-6 md:text-[16px]">{p.label}</span>
                <span className="relative block">
                  <select
                    value={size[p.key]}
                    onChange={(e) => pick({ [p.key]: Number(e.target.value) })}
                    className="h-[58px] w-full cursor-pointer appearance-none rounded-[20px] bg-transparent pb-2 pl-4 pr-6 text-[29px] font-semibold tracking-[-0.03em] focus:outline-none md:h-[76px] md:pb-3 md:pl-6 md:pr-10 md:text-[44px]"
                  >
                    {p.options.map((o) => (
                      <option key={o} value={o} className="text-[18px] tracking-normal">
                        {p.before}
                        {o}
                      </option>
                    ))}
                  </select>
                  <Chevron className="right-3 -mt-1 text-[#2A66D9] md:right-5" />
                </span>
              </label>
            ))}
          </div>
          <p className="mt-4 text-[16px] text-white/90 md:text-[17px]">
            {t.tyres.explain(size.profile, sidewall(size))} {t.tyres.height(Math.round(size.rim * 25.4 + (2 * size.width * size.profile) / 100))}
          </p>

          <fieldset className="mt-7 min-w-0">
            <legend className="mb-2.5 text-[16px] font-medium">{t.tyres.brand}</legend>
            <div className="flex flex-wrap gap-2">
              {(['any', 'Toyo', 'Dunlop', 'other'] as const).map((b) => (
                <button key={b} type="button" aria-pressed={brand === b} onClick={() => setBrand(b)} className={chip(brand === b)}>
                  {t.brands[b]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6 min-w-0">
            <legend className="mb-2.5 text-[16px] font-medium">{t.tyres.qty}</legend>
            <div className="flex gap-2">
              {[1, 2, 4].map((n) => (
                <button key={n} type="button" aria-pressed={qty === n} onClick={() => setQty(n)} className={`${chip(qty === n)} min-w-[68px]`}>
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          <External href={wa(t.tyres.message(name, qty, brand))} className={`${button} mt-8 w-full bg-[#071331] text-white hover:bg-[#0F2250] sm:w-auto`}>
            <WhatsAppIcon className="h-5 w-5" />
            {t.tyres.ask(name)}
          </External>
        </div>
      </div>
    </section>
  )
}

const Stars = ({ label }: { label: string }) => (
  <svg role="img" aria-label={label} viewBox="0 0 124 20" className="h-5 w-[124px] fill-[#F5A800]">
    {[0, 26, 52, 78, 104].map((x) => (
      <path key={x} transform={`translate(${x} 0)`} d="M10 .8l2.8 6 6.5.8-4.8 4.5 1.3 6.5L10 15.4l-5.8 3.2 1.3-6.5L.7 7.6l6.5-.8z" />
    ))}
  </svg>
)

function Reviews() {
  const t = useText()
  const lang = useContext(LangContext)
  const shopName = (id: string) => shops.find((s) => s.id === id)!.name[lang]
  return (
    <section id="reviews" className="!scroll-mt-[-0.25rem] py-14 md:py-16">
      <div className={wrap}>
        <div data-fade="" className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2 className={h2}>{t.reviews.title}</h2>
          <div className="flex gap-6 md:gap-10">
            {(
              [
                ['86%', t.reviews.facebook],
                ['4.4', t.reviews.google],
              ] as const
            ).map(([figure, about]) => (
              <p key={figure} className="flex flex-1 flex-col gap-1 md:flex-none md:flex-row md:items-center md:gap-3.5">
                <span className="text-[38px] font-semibold leading-none tracking-[-0.04em] text-[#2A66D9] md:text-[50px]">{figure}</span>
                <span className="max-w-[12.5em] text-balance text-[15px] leading-[1.35] text-[#45506A] md:text-[16px]">{about}</span>
              </p>
            ))}
          </div>
        </div>

        <div data-fade="" className="-mx-5 mt-7 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:-mx-10 md:mt-10 md:scroll-px-10 md:gap-4 md:px-10 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {reviews.map((r, i) => (
            <figure key={r.name} className={`flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col rounded-[20px] p-5 md:p-6 lg:w-auto lg:max-w-none ${i === 0 ? 'bg-[#2A66D9] text-white' : 'bg-[#EDF2FA]'}`}>
              <Stars label={t.reviews.stars} />
              <blockquote lang={r.from} className="mt-4 text-[18px] font-medium leading-[1.35] tracking-[-0.01em] xl:text-[20px]">
                “{r.said[r.from]}”
              </blockquote>
              {r.from !== lang && <p className={`mt-2 text-[16px] leading-[1.4] ${i === 0 ? 'text-white/85' : 'text-[#45506A]'}`}>{r.said[lang]}</p>}
              <figcaption className="mt-auto pt-5 text-[16px] leading-[1.4]">
                <span className="block font-semibold">{r.name}</span>
                <span className={i === 0 ? 'text-white/85' : 'text-[#45506A]'}>{t.reviews.from(shopName(r.shop))}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <External href={maps(shops[0].map)} className="mt-4 inline-block py-2 text-[17px] font-semibold text-[#2A66D9] underline underline-offset-4 hover:decoration-2">
          {t.reviews.more}
        </External>
      </div>
    </section>
  )
}

function Hours({ hours, className = '' }: { hours: { week: string; sunday: string }; className?: string }) {
  const t = useText()
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-4 lg:gap-x-5 whitespace-nowrap gap-y-1 ${className}`}>
      <dt>{t.hours.week}</dt>
      <dd>{hours.week}</dd>
      <dt>{t.hours.sunday}</dt>
      <dd>{hours.sunday}</dd>
    </dl>
  )
}

function Branches() {
  const t = useText()
  const lang = useContext(LangContext)
  return (
    <section id="branches" className="!scroll-mt-[-1.75rem] bg-[#EDF2FA] py-16 md:py-28">
      <div className={wrap}>
        <h2 data-fade="" className={h2}>{t.branches.title}</h2>
        <div className="mt-9 grid gap-5 md:mt-14 md:grid-cols-2">
          {shops.map((s, i) => (
            <article key={s.id} data-fade="" style={{ transitionDelay: i === 2 ? '100ms' : undefined }} className={`flex flex-col overflow-hidden rounded-[20px] bg-white md:rounded-[24px] ${i === 0 ? 'md:col-span-2 lg:grid lg:grid-cols-[1.1fr_1fr] xl:grid-cols-[1.55fr_1fr]' : ''}`}>
              <img
                loading="lazy"
                src={`${IMG}/${s.id}.webp`}
                alt={t.branches.photo(s.name[lang])}
                width={s.w}
                height={s.h}
                className={`block w-full object-cover ${i === 0 ? 'aspect-[16/9] lg:h-full lg:min-h-[480px]' : 'aspect-[3/2]'}`}
              />
              <div className={`flex flex-1 flex-col p-6 md:p-8 ${i === 0 ? 'lg:justify-center lg:p-8 xl:p-11 2xl:p-12' : ''}`}>
                <h3 className={`flex items-center gap-3 text-[28px] font-semibold leading-none tracking-[-0.03em] md:text-[36px] ${zh}`}>
                  {s.name[lang]}
                  {i === 0 && <span className="rounded-full bg-[#2A66D9] px-3 py-1.5 text-[14px] font-semibold leading-none tracking-normal text-white md:text-[15px]">{t.branches.hq}</span>}
                </h3>
                <address className="mt-4 text-[17px] not-italic text-[#45506A] md:text-[18px]">
                  {s.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <Hours hours={s.hours} className="mb-7 mt-4 text-[17px] md:text-[18px]" />
                <div className={`grid max-w-[440px] grid-cols-[repeat(auto-fit,minmax(min(100%,184px),1fr))] gap-2.5 ${i === 0 ? '' : 'mt-auto'}`}>
                  <External href={maps(s.map)} className={`${blue} !min-h-[50px] !px-4`}>
                    {t.branches.maps}
                  </External>
                  <External href={wa(t.branches.message(s.name[lang]))} className={`${button} !min-h-[50px] border border-[#B9C6DE] !px-4 hover:border-[#2A66D9] hover:text-[#2A66D9]`}>
                    <WhatsAppIcon className="h-5 w-5" />
                    {t.branches.ask}
                  </External>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const t = useText()
  const lang = useContext(LangContext)
  const big = `block w-fit py-1.5 text-[clamp(22px,2.1vw,30px)] font-semibold leading-tight tracking-[-0.025em] hover:underline hover:decoration-2 hover:underline-offset-[6px]`
  const small = 'text-[16px] text-white/75'
  return (
    <footer id="contact" className="!scroll-mt-0 bg-[#071331] pb-28 pt-16 text-white md:pb-12 md:pt-24">
      <div className={wrap}>
        <div data-fade="" className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <h2 className={h2}>{t.contact.title}</h2>
            <p className="mt-4 text-[18px] text-white/85 md:text-[20px]">{t.contact.text}</p>
            <External href={wa(t.hello)} className={`${button} mt-7 bg-white text-[#0B2A6B] hover:bg-[#DDE7FB]`}>
              <WhatsAppIcon className="h-5 w-5" />
              {t.contact.chat}
            </External>
          </div>
          <div className="grid content-start gap-7 sm:grid-cols-2">
            <p>
              <span className={small}>{t.contact.phone}</span>
              <a href="tel:+60127229185" className={big}>
                012-722 9185
              </a>
            </p>
            <p>
              <span className={small}>{t.contact.office}</span>
              <a href="tel:+60390749185" className={big}>
                03-9074 9185
              </a>
            </p>
            <p className="sm:col-span-2">
              <span className={small}>{t.contact.email}</span>
              <a href={`mailto:${EMAIL}`} className={`${big} break-all`}>
                {EMAIL}
              </a>
            </p>
          </div>
        </div>

        <h3 className="mt-14 border-t border-white/20 pt-9 text-[20px] font-semibold md:mt-20 md:pt-11 md:text-[22px]">{t.hours.title}</h3>
        <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
          {shops.map((s) => (
            <div key={s.id} className="text-[17px] md:max-lg:text-[16px]">
              <p className="mb-2 font-semibold">{s.name[lang]}</p>
              <Hours hours={s.hours} className="text-white/85" />
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-7 border-t border-white/20 pt-9 md:mt-16 md:flex-row md:items-end md:justify-between md:pr-24 min-[1700px]:pr-0">
          <div>
            <Name className="text-[30px] leading-none md:text-[36px]" />
            <span className="mt-2 block text-[15px] text-white/85">Auto Services & Tyre Sdn. Bhd.</span>
          </div>
          <nav aria-label={t.contact.follow} className="flex flex-wrap gap-x-7 gap-y-1 text-[16px]">
            {navLinks.map((id) => (
              <a key={id} href={`#${id}`} className="py-2 text-white/85 hover:text-white hover:underline hover:underline-offset-4">
                {t.nav[id]}
              </a>
            ))}
            <External href={FACEBOOK} className="py-2 text-white/85 hover:text-white hover:underline hover:underline-offset-4">
              Facebook
            </External>
          </nav>
        </div>
      </div>
    </footer>
  )
}

// Blocks marked data-fade come in softly from below as they reach the screen, and
// go again when the visitor scrolls back up past them. Without JavaScript they
// are simply there.
function useFades() {
  useEffect(() => {
    const watch = new IntersectionObserver(
      (blocks) =>
        blocks.forEach((b) => {
          const below = !b.isIntersecting && b.boundingClientRect.top > 0
          ;(b.target as HTMLElement).dataset.fade = below ? 'off' : 'on'
        }),
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('[data-fade]').forEach((el) => watch.observe(el))
    return () => watch.disconnect()
  }, [])
}

export default function WengChoon() {
  const [lang, setLang] = useState<Lang>('en')
  const [menu, setMenu] = useState(false)
  const [atRims, setAtRims] = useState(false)
  useFades()
  const t = text[lang]

  // ?lang=ms or ?lang=zh opens the page in that language. After that the
  // visitor's own choice is remembered.
  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem('wc-lang')
    } catch {
      // Private windows can refuse storage; the page then starts in English.
    }
    const wanted = new URLSearchParams(window.location.search).get('lang') ?? saved
    if (langs.some((l) => l.id === wanted)) setLang(wanted as Lang)
    if (!window.location.search && !window.location.hash) window.scrollTo(0, 0)
  }, [])

  const choose = (next: Lang) => {
    setLang(next)
    try {
      localStorage.setItem('wc-lang', next)
    } catch {
      // Same as above: the choice just isn't remembered.
    }
  }

  return (
    <LangContext.Provider value={lang}>
      <SEO path={PATH} />
      <Helmet>
        <html lang={lang} />
        <meta name="theme-color" content="#2A66D9" />
        <link rel="preload" href={SIGN_FONT} as="font" type="font/woff2" crossOrigin="anonymous" />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div lang={lang} className={`min-h-screen overflow-x-clip bg-white text-[17px] leading-[1.5] text-[#0B1220] antialiased`}>
        <p className="relative z-10 bg-[#071331] px-4 py-2 text-center text-[13px] text-white/90 md:text-[14px]">
          {t.draft[0]}{' '}
          <a href="https://upwrdstudio.com" className="font-semibold text-white underline underline-offset-2">
            UPWRD Studio
          </a>
          {lang === 'zh' ? ' ' : '. '}
          {t.draft[1]}
        </p>
        <Header lang={lang} onLang={choose} menu={menu} setMenu={setMenu} />
        <main>
          <Hero />
          <Rims onScreen={setAtRims} />
          <Tyres />
          <Reviews />
          <Branches />
        </main>
        <Footer />

        {/* On a phone the rim panel already has a WhatsApp button at the bottom. */}
        <External
          href={wa(t.hello)}
          label={t.chat}
          className={`fixed bottom-5 right-5 z-30 grid h-[60px] w-[60px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(7,19,49,0.35)] transition-[transform,opacity] duration-300 hover:scale-105 md:bottom-8 md:right-8 md:h-[68px] md:w-[68px] ${menu ? 'hidden' : ''} ${atRims ? 'max-md:pointer-events-none max-md:translate-y-6 max-md:opacity-0' : ''}`}
        >
          <WhatsAppIcon className="h-8 w-8 md:h-9 md:w-9" />
        </External>
      </div>
    </LangContext.Provider>
  )
}
