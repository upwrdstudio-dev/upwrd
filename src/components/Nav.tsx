import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import { lockScroll } from '../lib/scroll'
import { CONTACT, whatsappLink } from '../data/site'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/#services', label: 'Services' },
  { to: '/design', label: 'Design' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/guides', label: 'Guides' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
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

  const isActive = (to: string) => (to.startsWith('/#') ? pathname === '/' && hash === to.slice(1) : pathname.startsWith(to))
  const solid = scrolled || open

  return (
    // A zero-height sticky rail rather than position: fixed. Recent iOS
    // Safari can paint a fixed top bar below where it hit-tests, which made
    // the menu button unresponsive once scrolled; sticky stays in sync.
    <div className="sticky top-0 z-[300] h-0">
      <header
        className={`border-b transition-[background-color,border-color] duration-300 ${
          solid ? 'border-ink/[0.07] bg-white/90 backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-site items-center justify-between px-5 md:h-[76px] md:px-10">
          <Link to="/" aria-label="UPWRD Studio home" className="-my-2 py-2 text-ink">
            <Logo className="w-[100px] md:w-[108px]" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.map((l) => {
              const active = isActive(l.to)
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-[15px] font-medium transition-colors ${active ? 'text-ink' : 'text-ink/55 hover:text-ink'}`}
                >
                  {l.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/#enquire"
              className="hidden h-10 items-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink-700 sm:inline-flex"
            >
              Start a project
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 touch-manipulation place-items-center text-ink lg:hidden"
            >
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="menu-sheet absolute inset-x-0 top-[68px] overflow-y-auto bg-white px-5 pb-10 pt-6 text-ink lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ to: '/', label: 'Home' }, ...links, { to: '/#enquire', label: 'Contact' }].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-ink/[0.08] py-4 font-display text-[28px] font-semibold tracking-[-0.03em]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/#enquire" onClick={() => setOpen(false)} className="flex h-12 items-center justify-center rounded-full bg-ink text-[15px] font-medium text-white">
              Start a project
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 text-[15px] font-medium"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              {CONTACT.whatsappDisplay}
            </a>
          </div>
          <p className="mt-8 text-[15px] text-ink/55">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        </div>
      )}
    </div>
  )
}
