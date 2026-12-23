import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import { lockScroll } from '../lib/scroll'
import { CONTACT, whatsappLink } from '../data/site'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/design', label: 'Design' },
  { to: '/#pricing', label: 'Prices' },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  // Every page starts in the dark room, so the bar is clear at the top. It
  // slides away while scrolling down and comes back as a dark strip on the way up.
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    lockScroll(true)
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 80)
      if (Math.abs(y - last.current) > 6) {
        setHidden(y > 160 && y > last.current)
        last.current = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to: string) => (to.startsWith('/#') ? pathname === '/' && hash === to.slice(1) : pathname.startsWith(to))

  return (
    // A zero-height sticky rail rather than position: fixed. Recent iOS
    // Safari can paint a fixed top bar below where it hit-tests, which made
    // the menu button unresponsive once scrolled; sticky stays in sync.
    <div className="sticky top-0 z-[300] h-0">
      <header
        className={`relative z-10 transition-[transform,background-color] duration-500 ease-out-expo focus-within:translate-y-0 text-white ${open ? 'bg-night' : solid ? 'bg-night/80 backdrop-blur-xl' : ''} ${
          hidden && !open ? '-translate-y-full' : ''
        }`}
      >
        <div className={`mx-auto flex h-[68px] max-w-site items-center justify-between px-5 transition-[height] duration-500 ease-out-expo md:px-10 ${solid ? 'md:h-[72px]' : 'md:h-[96px]'}`}>
          <Link to="/" aria-label="UPWRD Studio home" className="-my-2 py-2">
            <Logo className="w-[112px] md:w-[132px]" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 text-[16px] lg:flex">
            {links.map((l) => {
              const active = isActive(l.to)
              return (
                <Link key={l.to} to={l.to} aria-current={active ? 'page' : undefined} className={`transition-colors hover:text-white ${active ? 'text-white' : 'text-white/70'}`}>
                  {l.label}
                </Link>
              )
            })}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="ml-1 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 font-medium text-ink transition-colors hover:bg-sky">
              <WhatsAppIcon className="-ml-1 h-[18px] w-[18px]" />
              {CONTACT.whatsappDisplay.replace('+60 ', '0')}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="-mr-3 h-12 touch-manipulation px-3 text-[17px] font-medium lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {open && (
        <div className="menu-sheet absolute inset-x-0 top-0 flex flex-col overflow-y-auto bg-night px-5 pb-10 pt-[104px] text-white md:px-10 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ to: '/', label: 'Home' }, ...links, { to: '/#enquire', label: 'Contact' }].map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="display py-2 text-[38px]">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-10 space-y-1.5">
            <p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp {CONTACT.whatsappDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
