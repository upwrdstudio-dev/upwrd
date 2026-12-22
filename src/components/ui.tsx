import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// Shared building blocks: one container, one heading scale, one button
// shape, so every page reads as the same studio.

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-10 ${className}`}>{children}</div>
}

/** Small grey label above a heading. */
export function Kicker({ children, tone = 'light', className = '' }: { children: ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p className={`flex items-center gap-2 text-[14px] font-medium ${tone === 'dark' ? 'text-white/55' : 'text-ink/50'} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </p>
  )
}

const titleSizes = {
  xl: 'text-[44px] leading-[0.98] sm:text-[60px] lg:text-[84px] tracking-[-0.045em]',
  lg: 'text-[34px] leading-[1.04] md:text-[52px] tracking-[-0.035em]',
  md: 'text-[28px] leading-[1.1] md:text-[38px] tracking-[-0.03em]',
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
  return <H className={`text-balance font-display font-semibold ${titleSizes[size]} ${className}`}>{children}</H>
}

type BtnVariant = 'dark' | 'light' | 'outline' | 'outline-light' | 'whatsapp'

const btnStyles: Record<BtnVariant, string> = {
  dark: 'bg-ink text-white hover:bg-ink-700',
  light: 'bg-white text-ink hover:bg-stone',
  outline: 'border border-ink/15 text-ink hover:border-ink',
  'outline-light': 'border border-white/25 text-white hover:border-white',
  whatsapp: 'bg-[#25D366] text-[#062B16] hover:bg-[#1fbe5b]',
}

type BtnProps = {
  to: string
  children: ReactNode
  variant?: BtnVariant
  className?: string
  arrow?: boolean
  onClick?: () => void
}

export function Btn({ to, children, variant = 'dark', className = '', arrow = false, onClick }: BtnProps) {
  const cls = `group/btn inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-medium transition-colors duration-300 ${btnStyles[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />}
    </>
  )
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} onClick={onClick} className={cls} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    )
  }
  return (
    <Link to={to} onClick={onClick} className={cls}>
      {inner}
    </Link>
  )
}

/** Text link with an arrow, for "see all" style links. */
export function ArrowLink({ to, children, tone = 'light', className = '' }: { to: string; children: ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  const cls = `group/al inline-flex items-center gap-2 text-[15px] font-medium ${tone === 'dark' ? 'text-white' : 'text-ink'} ${className}`
  const inner = (
    <>
      <span className={`border-b pb-0.5 transition-colors ${tone === 'dark' ? 'border-white/30 group-hover/al:border-white' : 'border-ink/25 group-hover/al:border-ink'}`}>{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/al:translate-x-0.5" />
    </>
  )
  if (/^https?:/.test(to))
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    )
  return (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  )
}

export function Check({ className = 'text-ink' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`mt-[5px] h-3.5 w-3.5 shrink-0 ${className}`} aria-hidden="true">
      <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowRight({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowUpRight({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
