import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title } from './ui'

type Crumb = { to?: string; label: string }

/**
 * The dark room, filling its (positioned) parent. `door` shows the lit screen
 * at its far end; phones only ever get its glow, because words sit on top.
 */
export function Room({ className = 'inset-0', door = false, lazy = !door }: { className?: string; door?: boolean; lazy?: boolean }) {
  return (
    <div aria-hidden="true" className={`absolute overflow-hidden bg-night ${className}`}>
      <picture>
        {door && <source media="(min-width: 1024px)" srcSet="/images/gallery/room.webp" />}
        <img
          src="/images/gallery/dusk.webp"
          srcSet="/images/gallery/dusk-900.webp 900w, /images/gallery/dusk.webp 1800w"
          sizes="100vw"
          alt=""
          loading={lazy ? 'lazy' : 'eager'}
          className={`h-full w-full object-cover ${door ? 'object-[100%_78%]' : 'object-right'}`}
        />
      </picture>
    </div>
  )
}

// Top of the inner pages. `pictures` start in the dark and hang over its
// bottom edge.
export default function PageHeader({
  title,
  intro,
  crumbs,
  children,
  pictures,
  size = 'xl',
}: {
  title: ReactNode
  intro?: ReactNode
  /** Only for pages with a page above them that people may want to go back to. */
  crumbs?: Crumb[]
  children?: ReactNode
  pictures?: ReactNode
  size?: 'xl' | 'lg'
}) {
  return (
    <div className="relative text-white">
      <Room door className={pictures ? 'inset-x-0 top-0 bottom-[34vw] md:bottom-[13vw]' : 'inset-0'} />
      <Container className={`relative pt-[124px] md:pt-[200px] ${pictures ? '' : 'pb-14 md:pb-28'}`}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 md:mb-6">
            <ol className="flex flex-wrap items-center gap-x-2.5 text-[16px] text-white/60">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2.5">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Title as="h1" size={size} className={size === 'xl' ? 'max-w-[11.5em]' : 'max-w-[17em]'}>
          {title}
        </Title>
        {intro && <div className="mt-5 max-w-[34em] text-pretty text-white/75 md:mt-7 md:text-[20px]">{intro}</div>}
        {children && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div>}
        {pictures && <div className="mt-12 md:mt-16">{pictures}</div>}
      </Container>
    </div>
  )
}
