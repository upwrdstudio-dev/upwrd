import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon'

// Shared building blocks: one container, one heading scale, one set of buttons.

/** Keeps "RM" on the same line as its number. */
export const nb = (text: string) => text.replace(/\bRM (?=\d)/g, 'RM\u00a0')

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-10 ${className}`}>{children}</div>
}

const titleSizes = {
  xl: 'display text-[clamp(38px,10.4vw,54px)] lg:text-[clamp(56px,5.6vw,96px)]',
  lg: 'display text-[clamp(33px,9vw,46px)] lg:text-[clamp(46px,4.3vw,72px)]',
  md: 'display-sm text-[25px] md:text-[30px]',
  sm: 'display-sm text-[20px] md:text-[22px]',
}

export function Title({
  children,
  as: H = 'h2',
  size = 'lg',
  className = '',
}: {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  size?: keyof typeof titleSizes
  className?: string
}) {
  return <H className={`text-balance ${titleSizes[size]} ${className}`}>{children}</H>
}

const isExternal = (to: string) => /^(https?:|mailto:|tel:)/.test(to)

export function Anchor({ to, className, onClick, children }: { to: string; className: string; onClick?: () => void; children: ReactNode }) {
  if (isExternal(to))
    return (
      <a href={to} onClick={onClick} className={className} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  return (
    <Link to={to} onClick={onClick} className={className}>
      {children}
    </Link>
  )
}

const looks = {
  blue: 'bg-accent text-white hover:bg-[#3D66FF]',
  /** For dark backgrounds. */
  glass: 'bg-[#1C1C24]/85 text-white ring-1 ring-inset ring-white/15 backdrop-blur-md hover:bg-[#2C2C38]',
  /** For white backgrounds. */
  dark: 'bg-ink text-white hover:bg-accent',
}

export const btn = (look: keyof typeof looks = 'blue') =>
  `inline-flex h-[54px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 text-[17px] font-medium transition-colors duration-200 ${looks[look]}`

export function Btn({ to, children, look = 'blue', className = '' }: { to: string; children: ReactNode; look?: keyof typeof looks; className?: string }) {
  return (
    <Anchor to={to} className={`${btn(look)} ${className}`}>
      {to.startsWith('https://wa.me') && <WhatsAppIcon className="-ml-1 h-[21px] w-[21px]" />}
      {children}
    </Anchor>
  )
}

/** The small arrow used on links and cards. */
export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={`h-4 w-4 shrink-0 ${className}`}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Link with an arrow that slides on hover. */
export function ArrowLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Anchor to={to} className={`group/a inline-flex items-center gap-2 font-medium ${className}`}>
      {children}
      <Arrow className="transition-transform duration-300 ease-out-expo group-hover/a:translate-x-1" />
    </Anchor>
  )
}

/** Underlined link inside a sentence; works for pages here and for other sites. */
export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Anchor to={to} className={`underline decoration-1 [text-decoration-color:color-mix(in_srgb,currentColor_40%,transparent)] underline-offset-[4px] transition-colors hover:[text-decoration-color:currentColor] ${className}`}>
      {children}
    </Anchor>
  )
}

/** Questions that open to show the answer. The first one starts open. */
export function QA({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="space-y-2.5">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="qa rounded-[20px] bg-fog transition-colors open:bg-fog hover:bg-[#EBEBE8]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[20px] px-6 py-5 text-[18px] font-medium leading-snug md:px-8 md:py-6 md:text-[20px]">
            {f.q}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" className="qa-mark h-4 w-4 shrink-0 transition-transform duration-300 ease-out-expo">
              <path d="M8 2v12M2 8h12" />
            </svg>
          </summary>
          <div className="max-w-[42em] text-pretty px-6 pb-6 text-ink/75 md:px-8 md:pb-8">{typeof f.a === 'string' ? nb(f.a) : f.a}</div>
        </details>
      ))}
    </div>
  )
}
