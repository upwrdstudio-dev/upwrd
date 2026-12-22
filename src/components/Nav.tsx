import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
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
  // Every page starts with a dark header, so the bar is clear at the top. It
  // slides away while scrolling down and comes back, solid, on the way up.
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    return () => lockScroll(false)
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
    <div className="sticky top-0 z-[300] h-0 text-white">
      <header
        className={`relative z-10 transition-[transform,background-color] duration-500 ease-out-expo focus-within:translate-y-0 ${solid || open ? 'bg-ink' : ''} ${
          hidden && !open ? '-translate-y-full' : ''
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-site items-center justify-between px-5 md:h-[84px] md:px-10">
          <Link to="/" aria-label="UPWRD Studio home" className="-my-2 py-2">
            <Logo className="w-[112px] md:w-[132px]" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 text-[17px] font-medium tracking-[-0.01em] lg:flex">
            {links.map((l) => {
              const active = isActive(l.to)
              return (
                <Link key={l.to} to={l.to} aria-current={active ? 'page' : undefined} className={`transition-opacity hover:opacity-100 ${active ? '' : 'opacity-75'}`}>
                  {l.label}
                </Link>
              )
            })}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex h-12 items-center rounded-full bg-white px-6 text-ink transition-colors duration-300 hover:bg-accent hover:text-white"
            >
              WhatsApp us
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="h-11 touch-manipulation rounded-full bg-white px-5 text-[16px] font-medium text-ink lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {open && (
        <div className="menu-sheet absolute inset-x-0 top-0 flex flex-col overflow-y-auto bg-ink px-5 pb-10 pt-[100px] md:px-10 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ to: '/', label: 'Home' }, ...links, { to: '/#enquire', label: 'Contact' }].map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-1.5 text-[46px] font-semibold leading-[1.05] tracking-[-0.05em]">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-10 space-y-1.5 text-[18px] text-white/80">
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
