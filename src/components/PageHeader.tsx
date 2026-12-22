import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title } from './ui'

type Crumb = { to?: string; label: string }

// Inner-page header: breadcrumbs, title and intro. Pages follow it with
// their own pictures.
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
    <section className="pb-10 pt-28 md:pb-12 md:pt-36">
      <Container>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-x-2 text-[15px] text-ink/65">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.to ? (
                    <Link to={c.to} className="hover:text-accent">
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
        <Title as="h1" size={size} className="max-w-[19em]">
          {title}
        </Title>
        {intro && <div className="mt-5 max-w-[38em] text-pretty text-[18px] leading-relaxed text-ink/80 md:text-[19px]">{intro}</div>}
        {children && <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 text-[17px]">{children}</div>}
      </Container>
    </section>
  )
}
