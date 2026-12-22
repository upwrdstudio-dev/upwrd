import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { photoSrc } from '../lib/images'

// Shared building blocks for the site: one container width, one button
// shape, one heading style, so every page reads as the same brand.

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-8 ${className}`}>{children}</div>
}

type PhotoProps = {
  /** Base path without size suffix, e.g. photo('sketch') or workShot('chihao-hero'). */
  base: string
  alt: string
  className?: string
  sizes?: string
  eager?: boolean
}

export function Photo({ base, alt, className = '', sizes = '(min-width: 768px) 50vw, 100vw', eager = false }: PhotoProps) {
  const { src, srcSet } = photoSrc(base)
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  )
}

export function Eyebrow({
  children,
  tone = 'light',
  center = false,
}: {
  children: ReactNode
  tone?: 'light' | 'dark'
  center?: boolean
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] ${
        tone === 'dark' ? 'text-accent-soft' : 'text-accent'
      } ${center ? 'justify-center' : ''}`}
    >
      {!center && <span className={`h-px w-8 ${tone === 'dark' ? 'bg-accent-soft' : 'bg-accent'}`} aria-hidden="true" />}
      {children}
    </p>
  )
}

/** Accent part of a two-tone heading. */
export function Accent({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return <span className={tone === 'dark' ? 'text-accent-soft' : 'text-accent'}>{children}</span>
}

type SectionTitleProps = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  center?: boolean
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionTitle({ eyebrow, title, intro, tone = 'light', center = false, as = 'h2', className = '' }: SectionTitleProps) {
  const H = as
  return (
    <div className={`${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && <Eyebrow tone={tone} center={center}>{eyebrow}</Eyebrow>}
      <H
        className={`${eyebrow ? 'mt-4' : ''} text-balance text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] md:text-[38px] ${
          tone === 'dark' ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </H>
      {intro && (
        <p className={`mt-4 text-[15px] leading-[1.8] ${tone === 'dark' ? 'text-white/70' : 'text-ink/65'}`}>{intro}</p>
      )}
    </div>
  )
}

type BtnVariant = 'primary' | 'dark' | 'white' | 'outline' | 'outline-light' | 'whatsapp'

const btnStyles: Record<BtnVariant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-deep',
  dark: 'bg-ink text-white hover:bg-ink-700',
  white: 'bg-white text-ink hover:bg-sand',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/60 text-white hover:bg-white hover:text-ink',
  whatsapp: 'bg-[#25D366] text-[#062B16] hover:bg-[#1fbe5b]',
}

type BtnProps = {
  to: string
  children: ReactNode
  variant?: BtnVariant
  className?: string
  onClick?: () => void
}

export function Btn({ to, children, variant = 'primary', className = '', onClick }: BtnProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium transition-colors duration-300 ${btnStyles[variant]} ${className}`
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} onClick={onClick} className={cls} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} onClick={onClick} className={cls}>
      {children}
    </Link>
  )
}

export function Check({ className = 'text-accent' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`mt-[5px] h-3.5 w-3.5 shrink-0 ${className}`} aria-hidden="true">
      <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
