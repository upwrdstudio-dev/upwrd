import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title } from './ui'

type Crumb = { to?: string; label: string }

// Dark header for the inner pages. `pictures` sit across its bottom edge,
// half on the dark and half on the page below.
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
  crumbs?: Crumb[]
  children?: ReactNode
  pictures?: ReactNode
  size?: 'xl' | 'lg'
}) {
  return (
    <>
      <section className={`bg-ink pt-32 text-white md:pt-44 ${pictures ? 'pb-12 md:pb-16' : 'pb-16 md:pb-24'}`}>
        <Container>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
              <ol className="flex flex-wrap items-center gap-x-2 text-[16px] text-white/65">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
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
          <Title as="h1" size={size} className={`text-balance ${size === 'xl' ? 'max-w-[10em]' : 'max-w-[15em]'}`}>
            {title}
          </Title>
          {intro && <div className="mt-6 max-w-[34em] text-pretty text-[19px] leading-relaxed text-white/75 md:mt-9 md:text-[21px]">{intro}</div>}
          {children && <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-[18px]">{children}</div>}
        </Container>
      </section>
      {pictures && (
        <div className="bg-[linear-gradient(to_bottom,#0B0B0D_55%,#fff_55%)]">
          <Container>{pictures}</Container>
        </div>
      )}
    </>
  )
}
