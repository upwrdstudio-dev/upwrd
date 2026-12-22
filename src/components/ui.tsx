import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// Shared building blocks: one container, one heading scale, one button.

/** Keeps "RM" on the same line as its number. */
export const nb = (text: string) => text.replace(/\bRM (?=\d)/g, 'RM\u00a0')

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-8 ${className}`}>{children}</div>
}

const titleSizes = {
  xl: 'text-[34px] leading-[1.1] sm:text-[44px] lg:text-[58px] lg:leading-[1.06] tracking-[-0.02em]',
  lg: 'text-[28px] leading-[1.15] md:text-[38px] tracking-[-0.018em]',
  md: 'text-[22px] leading-[1.25] md:text-[26px] tracking-[-0.012em]',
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
  return <H className={`font-medium [font-stretch:108%] ${titleSizes[size]} ${className}`}>{children}</H>
}

/** Heading on the left, content on the right; stacks on phones. */
export function Split({ title, aside, children, id, className = '' }: { title: ReactNode; aside?: ReactNode; children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={className}>
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Title className="max-w-[12em]">{title}</Title>
          {aside && <div className="mt-4 max-w-sm text-[17px] leading-relaxed text-ink/75">{aside}</div>}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </Container>
    </section>
  )
}

const isExternal = (to: string) => /^(https?:|mailto:|tel:)/.test(to)

function Anchor({ to, className, onClick, children }: { to: string; className: string; onClick?: () => void; children: ReactNode }) {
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

export function Btn({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Anchor to={to} className={`inline-flex h-12 items-center justify-center bg-ink px-6 text-[16px] font-medium text-white transition-colors hover:bg-accent ${className}`}>
      {children}
    </Anchor>
  )
}

/** Underlined text link; works for pages here and for other sites. */
export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Anchor to={to} className={`underline decoration-ink/30 decoration-1 underline-offset-[5px] transition-colors hover:text-accent hover:decoration-accent ${className}`}>
      {children}
    </Anchor>
  )
}

/** Questions and answers, all readable without clicking. */
export function QA({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-9 md:grid-cols-2">
      {items.map((f) => (
        <div key={f.q}>
          <dt className="text-[17px] font-semibold leading-snug">{f.q}</dt>
          <dd className="mt-2 text-pretty text-[16px] leading-relaxed text-ink/75">{nb(f.a)}</dd>
        </div>
      ))}
    </dl>
  )
}
