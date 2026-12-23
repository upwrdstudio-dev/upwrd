import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// Shared building blocks: one container, one heading scale, one button.

/** Keeps "RM" on the same line as its number. */
export const nb = (text: string) => text.replace(/\bRM (?=\d)/g, 'RM\u00a0')

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-10 ${className}`}>{children}</div>
}

const titleSizes = {
  xl: 'text-[clamp(38px,10.4vw,48px)] leading-[1.06] tracking-[-0.02em] lg:text-[clamp(50px,4.5vw,80px)]',
  lg: 'text-[clamp(32px,8.6vw,42px)] leading-[1.1] tracking-[-0.018em] lg:text-[clamp(42px,3.4vw,58px)]',
  md: 'text-[27px] leading-[1.18] tracking-[-0.012em] md:text-[32px]',
  sm: 'text-[23px] leading-[1.25] tracking-[-0.008em] md:text-[25px]',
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
  return <H className={`${size === 'sm' ? 'font-medium' : 'font-normal'} ${titleSizes[size]} ${className}`}>{children}</H>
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

/** The one button on the site. Everything else is a text link. */
export function Btn({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Anchor
      to={to}
      className={`inline-flex h-[54px] items-center justify-center whitespace-nowrap bg-accent px-7 text-[19px] font-medium text-white transition-colors duration-200 hover:bg-ink ${className}`}
    >
      {children}
    </Anchor>
  )
}

/** Underlined text link; works for pages here and for other sites. */
export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Anchor to={to} className={`underline decoration-1 [text-decoration-color:color-mix(in_srgb,currentColor_45%,transparent)] underline-offset-[5px] transition-opacity hover:opacity-60 ${className}`}>
      {children}
    </Anchor>
  )
}

/** Questions with their answers, all readable without clicking. */
export function QA({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="gap-x-6 md:columns-2 lg:gap-x-20">
      {items.map((f) => (
        <div key={f.q} className="mb-9 break-inside-avoid md:mb-12">
          <dt className="text-[21px] font-medium leading-snug md:text-[22px]">{f.q}</dt>
          <dd className="mt-2 max-w-[34em] text-pretty">{nb(f.a)}</dd>
        </div>
      ))}
    </dl>
  )
}
