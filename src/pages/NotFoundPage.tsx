import SEO from '../components/SEO'
import { Container, Btn, Photo } from '../components/ui'
import { photo } from '../lib/images'

export default function NotFoundPage() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white">
      <SEO
        path="/404"
        fallback={{ title: 'Page not found | UPWRD Studio', description: "This page doesn't exist or has moved.", image: '/brand/upwrd-og.png', noindex: true }}
      />
      <Photo base={photo('open-sign')} alt="" eager sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
      <Container className="relative py-32 text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent-soft">Error 404</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-[34px] font-semibold leading-tight md:text-[52px]">
          Sorry, this page has <span className="text-accent-soft">moved.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-white/75">The page you were looking for doesn’t exist or has moved. Try the homepage or our work.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Btn to="/">Back to Home</Btn>
          <Btn to="/work" variant="outline-light">
            See Our Work
          </Btn>
        </div>
      </Container>
    </section>
  )
}
