import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container, Eyebrow, Photo } from './ui'

type Crumb = { to?: string; label: string }

type PageBannerProps = {
  /** Background photo base path (see lib/images). */
  image: string
  imageAlt: string
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
  /** Shorter banner for article pages. */
  compact?: boolean
}

// Inner-page header: a full-width photo with a dark overlay, the page title
// and breadcrumbs on top. The nav sits over it in its light (white) style.
export default function PageBanner({ image, imageAlt, eyebrow, title, intro, crumbs, children, compact = false }: PageBannerProps) {
  return (
    <header className={`relative flex items-end overflow-hidden bg-ink text-white ${compact ? 'min-h-[380px] md:min-h-[440px]' : 'min-h-[460px] md:min-h-[560px]'}`}>
      <Photo base={image} alt={imageAlt} eager sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/45" aria-hidden="true" />
      <Container className="relative pb-14 pt-32 md:pb-20 md:pt-44">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-white/70">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
        <h1 className={`text-balance font-semibold leading-[1.15] tracking-[-0.01em] ${eyebrow ? 'mt-4' : ''} ${compact ? 'max-w-3xl text-[30px] md:text-[44px]' : 'max-w-3xl text-[34px] md:text-[52px]'}`}>
          {title}
        </h1>
        {intro && <p className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-white/80 md:text-base">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </header>
  )
}
