import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { Container, Btn, Title } from '../components/ui'

const links = [
  { to: '/work', label: 'Our work' },
  { to: '/#services', label: 'Services' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/guides', label: 'Guides' },
]

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[80svh] items-center pb-24 pt-36">
      <SEO
        path="/404"
        fallback={{ title: 'Page not found | UPWRD Studio', description: "This page doesn't exist or has moved.", image: '/brand/upwrd-og.png', noindex: true }}
      />
      <Container>
        <p className="text-[15px] text-ink/45">Error 404</p>
        <Title as="h1" size="xl" className="mt-6 max-w-4xl">
          Sorry, this page has moved.
        </Title>
        <p className="mt-7 max-w-md text-[18px] leading-relaxed text-ink/60">
          The page you were looking for doesn’t exist or has moved. Try one of these instead.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Btn to="/" arrow>
            Back to home
          </Btn>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="inline-flex h-12 items-center rounded-full border border-ink/15 px-5 text-[15px] font-medium transition-colors hover:border-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
