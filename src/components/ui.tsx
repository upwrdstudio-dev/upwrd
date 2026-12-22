import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// Shared building blocks: one container, one heading scale, one button.

/** Keeps "RM" on the same line as its number. */
export const nb = (text: string) => text.replace(/\bRM (?=\d)/g, 'RM\u00a0')

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-10 ${className}`}>{children}</div>
}

const titleSizes = {
  hero: 'text-[clamp(40px,11vw,60px)] leading-[1] tracking-[-0.045em] lg:text-[clamp(52px,min(5.4vw,10vh),96px)]',
  xl: 'text-[clamp(36px,9.6vw,52px)] leading-[1.03] tracking-[-0.04em] lg:text-[clamp(52px,4.4vw,76px)]',
  lg: 'text-[clamp(31px,8.2vw,42px)] leading-[1.06] tracking-[-0.035em] lg:text-[clamp(40px,3.3vw,56px)]',
  md: 'text-[26px] leading-[1.12] tracking-[-0.03em] md:text-[32px]',
  sm: 'text-[22px] leading-[1.2] tracking-[-0.025em] md:text-[25px]',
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
  return <H className={`font-semibold ${titleSizes[size]} ${className}`}>{children}</H>
}

/** Heading that stays in view on the left while the content scrolls by. */
export function Split({ title, aside, children, id, className = '' }: { title: ReactNode; aside?: ReactNode; children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={className}>
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Title className="max-w-[11em]">{title}</Title>
            {aside && <div className="mt-6 max-w-sm text-[18px] leading-relaxed opacity-70">{aside}</div>}
          </div>
        </div>
        <div className="lg:col-span-7">{children}</div>
      </Container>
    </section>
  )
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

const tones = {
  ink: 'bg-ink text-white hover:bg-accent',
  white: 'bg-white text-ink hover:bg-accent hover:text-white',
  blue: 'bg-accent text-white hover:bg-white hover:text-ink',
  line: 'border border-current hover:border-accent hover:bg-accent hover:text-white',
}

export function Btn({ to, children, tone = 'ink', className = '' }: { to: string; children: ReactNode; tone?: keyof typeof tones; className?: string }) {
  return (
    <Anchor
      to={to}
      className={`inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-full px-6 text-[17px] md:px-7 font-medium tracking-[-0.01em] transition-colors duration-300 ${tones[tone]} ${className}`}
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

/** Questions that open on click. */
export function QA({ items, name }: { items: { q: string; a: string }[]; name: string }) {
  return (
    <div className="border-t border-ink/15">
      {items.map((f, i) => (
        <details key={f.q} name={name} open={i === 0} className="group border-b border-ink/15">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[19px] font-medium leading-snug tracking-[-0.015em] transition-colors hover:text-accent md:py-6 md:text-[21px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="relative mt-1.5 h-4 w-4 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-[1.5px] before:w-full before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0" />
          </summary>
          <p className="max-w-[38em] text-pretty pb-7 text-[17px] leading-relaxed text-ink/75">{nb(f.a)}</p>
        </details>
      ))}
    </div>
  )
}
