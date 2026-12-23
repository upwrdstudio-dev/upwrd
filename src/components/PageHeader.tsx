import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title } from './ui'

type Crumb = { to?: string; label: string }

/** The empty sunlit wall. Fills its (positioned) parent. */
export function Wall({ className = 'inset-0' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`absolute overflow-hidden bg-stone ${className}`}>
      <img
        src="/images/scene/wall-1800.webp"
        srcSet="/images/scene/wall-1000.webp 1000w, /images/scene/wall-1800.webp 1800w"
        sizes="100vw"
        alt=""
        className="h-full w-full object-cover object-top"
      />
    </div>
  )
}

// Top of the inner pages. `pictures` start on the wall and hang over its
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
    <div className="relative">
      <Wall className={pictures ? 'inset-x-0 top-0 bottom-[34vw] md:bottom-[13vw]' : 'inset-0'} />
      <Container className={`relative pt-[108px] md:pt-[168px] ${pictures ? '' : 'pb-12 md:pb-20'}`}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-4 md:mb-5">
            <ol className="flex flex-wrap items-center gap-x-2 text-[17px]">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.to ? (
                    <Link to={c.to} className="underline-offset-4 hover:underline">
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
        <Title as="h1" size={size} className={`text-balance ${size === 'xl' ? 'max-w-[13em]' : 'max-w-[18em]'}`}>
          {title}
        </Title>
        {intro && <div className="mt-4 max-w-[34em] text-pretty md:mt-6 md:text-[21px]">{intro}</div>}
        {children && <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">{children}</div>}
        {pictures && <div className="mt-10 md:mt-14">{pictures}</div>}
      </Container>
    </div>
  )
}
