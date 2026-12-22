import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// Shared building blocks: one container, one heading scale, one button.

/** Keeps "RM" on the same line as its number. */
export const nb = (text: string) => text.replace(/\bRM (?=\d)/g, 'RM\u00a0')

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-10 ${className}`}>{children}</div>
}

const titleSizes = {
  hero: 'text-[clamp(46px,13.2vw,72px)] leading-[0.94] tracking-[-0.055em] lg:text-[clamp(60px,min(7.5vw,12.4vh),136px)]',
  xl: 'text-[clamp(44px,12vw,68px)] leading-[0.96] tracking-[-0.05em] lg:text-[clamp(68px,6.8vw,120px)]',
  lg: 'text-[clamp(38px,10vw,56px)] leading-[1] tracking-[-0.045em] lg:text-[clamp(52px,min(5.2vw,9vh),92px)]',
  md: 'text-[28px] leading-[1.08] tracking-[-0.035em] md:text-[36px]',
  sm: 'text-[22px] leading-[1.15] tracking-[-0.025em] md:text-[26px]',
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
            <Title className="max-w-[9em]">{title}</Title>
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
      className={`inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-6 text-[17px] md:px-7 font-medium tracking-[-0.01em] transition-colors duration-300 ${tones[tone]} ${className}`}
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
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[21px] font-medium leading-snug tracking-[-0.02em] transition-colors hover:text-accent md:py-7 md:text-[26px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="relative mt-1.5 h-5 w-5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-full before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-0.5 after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0" />
          </summary>
          <p className="max-w-[38em] text-pretty pb-8 text-[18px] leading-relaxed text-ink/75">{nb(f.a)}</p>
        </details>
      ))}
    </div>
  )
}
