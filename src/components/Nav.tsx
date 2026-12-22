import { useEffect, useState } from 'react'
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
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [open])

  const isActive = (to: string) => (to.startsWith('/#') ? pathname === '/' && hash === to.slice(1) : pathname.startsWith(to))

  return (
    // A zero-height sticky rail rather than position: fixed. Recent iOS
    // Safari can paint a fixed top bar below where it hit-tests, which made
    // the menu button unresponsive once scrolled; sticky stays in sync.
    <div className="sticky top-0 z-[300] h-0">
      <header className="bg-white">
        <div className="mx-auto flex h-16 max-w-site items-center justify-between px-5 md:h-[72px] md:px-8">
          <Link to="/" aria-label="UPWRD Studio home" className="-my-2 py-2 text-ink">
            <Logo className="w-[104px] md:w-[116px]" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 text-[16px] lg:flex">
            {links.map((l) => {
              const active = isActive(l.to)
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  className={`decoration-1 underline-offset-[6px] hover:text-accent ${active ? 'underline' : ''}`}
                >
                  {l.label}
                </Link>
              )
            })}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="ml-5 font-medium text-accent hover:text-ink">
              WhatsApp {CONTACT.whatsappDisplay}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="-mr-3 h-11 touch-manipulation px-3 text-[17px] font-medium lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {open && (
        <div className="menu-sheet absolute inset-x-0 top-16 overflow-y-auto bg-white px-5 pb-10 pt-4 md:top-[72px] md:px-8 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ to: '/', label: 'Home' }, ...links, { to: '/#enquire', label: 'Contact' }].map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2.5 text-[30px] font-medium leading-tight tracking-[-0.015em] [font-stretch:108%]">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 space-y-2 text-[18px]">
            <p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-accent">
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
