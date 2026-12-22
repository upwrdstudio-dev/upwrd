import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title } from './ui'

type Crumb = { to?: string; label: string }

// Inner-page header: breadcrumbs, a large title and an intro, on white.
// Pages follow it with their own picture (usually real work).
export default function PageHeader({
  title,
  intro,
  crumbs,
  children,
  size = 'xl',
}: {
  title: ReactNode
  intro?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
  size?: 'xl' | 'lg'
}) {
  return (
    <section className="pb-12 pt-32 md:pb-16 md:pt-44">
      <Container>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 md:mb-10">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-ink/45">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-ink">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink/70">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Title as="h1" size={size} className="max-w-5xl">
          {title}
        </Title>
        {intro && <div className="mt-7 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink/60 md:text-[19px]">{intro}</div>}
        {children && <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div>}
      </Container>
    </section>
  )
}
