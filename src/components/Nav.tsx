import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import { lockScroll } from '../lib/scroll'
import { CONTACT, whatsappLink } from '../data/site'

const links = [
  { to: '/', label: 'Home' },
  { to: '/#services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/design', label: 'Design' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [open])

  // Every page opens on a dark photo banner, so the bar starts transparent
  // with white text and turns solid white once the page scrolls.
  const solid = scrolled || open
  const isActive = (to: string) => (to === '/' ? pathname === '/' && !hash : to.startsWith('/#') ? pathname === '/' && hash === to.slice(1) : pathname.startsWith(to))

  return (
    // A zero-height sticky rail rather than position: fixed. Recent iOS
    // Safari can paint a fixed top bar below where it hit-tests, which made
    // the menu button unresponsive once scrolled; sticky stays in sync.
    <div className="sticky top-0 z-[300] h-0">
      <header
        className={`transition-[background-color,box-shadow,color] duration-300 ${
          solid ? 'bg-white text-ink shadow-[0_2px_20px_-8px_rgba(0,0,0,0.18)]' : 'bg-transparent text-white'
        }`}
      >
        <div className={`mx-auto flex max-w-site items-center justify-between px-5 transition-[height] duration-300 md:px-8 ${solid ? 'h-16' : 'h-20'}`}>
          <Link to="/" aria-label="UPWRD Studio home" className="-my-2 py-2">
            <Logo className="w-[104px]" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map((l) => {
              const active = isActive(l.to)
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-medium transition-colors ${
                    active ? (solid ? 'text-accent' : 'text-white') : solid ? 'text-ink/75 hover:text-accent' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {l.label}
                  {active && <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-accent" />}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/#enquire"
              className={`hidden rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors sm:inline-flex ${
                solid ? 'bg-accent text-white hover:bg-accent-deep' : 'border border-white/70 text-white hover:bg-white hover:text-ink'
              }`}
            >
              Free Website Check
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 touch-manipulation place-items-center lg:hidden"
            >
              <span className="relative block h-3.5 w-6">
                <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 top-1.5 h-[2px] w-full bg-current transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="menu-sheet absolute inset-x-0 top-16 overflow-y-auto bg-white px-5 pb-10 pt-4 text-ink lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {[...links, { to: '/#enquire', label: 'Contact' }].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`border-b border-ink/10 py-4 text-lg font-medium ${isActive(l.to) ? 'text-accent' : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/#enquire" onClick={() => setOpen(false)} className="rounded-full bg-accent px-6 py-3.5 text-center text-sm font-medium text-white">
              Free Website Check
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-[#062B16]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp {CONTACT.whatsappDisplay}
            </a>
          </div>
          <p className="mt-8 text-sm text-ink/60">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        </div>
      )}
    </div>
  )
}
