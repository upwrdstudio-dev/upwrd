import { Link } from 'react-router-dom'
import { Container, SectionTitle, Photo, ArrowRight } from '../ui'
import Reveal from '../Reveal'
import { photo } from '../../lib/images'

type Industry = {
  title: string
  body: string
  image: string
  alt: string
  service: { to: string; label: string }
  concept?: { to: string; name: string }
}

// "Who we build for": lets visitors find their own industry, and links each
// one to its service page (internal links help those pages rank).
const industries: Industry[] = [
  {
    title: 'Cafés & restaurants',
    body: 'Menus people can read on a phone, WhatsApp bookings and pre-orders, and your location, hours and parking up front.',
    image: photo('cafe'),
    alt: 'A café interior with a counter and tables',
    service: { to: '/services/restaurant-website-design', label: 'Restaurant & café websites' },
    concept: { to: '/concepts/ondeh-bakehouse', name: 'Ondeh Bakehouse' },
  },
  {
    title: 'Spas, salons & beauty',
    body: 'Treatment menus with prices, easy booking, and visuals that match your space and your feed.',
    image: photo('halia-massage'),
    alt: 'A hot stone massage at a spa',
    service: { to: '/services/spa-salon-website-design', label: 'Spa & salon websites' },
    concept: { to: '/concepts/halia-house', name: 'Halia House' },
  },
  {
    title: 'Professional firms',
    body: 'Clear service pages, FAQs that answer what clients ask, and enquiries that go straight to the right person.',
    image: photo('northline-handshake'),
    alt: 'A client and an adviser shaking hands across a desk',
    service: { to: '/services/professional-services-website-design', label: 'Websites for firms' },
    concept: { to: '/concepts/northline-advisory', name: 'Northline Advisory' },
  },
  {
    title: 'Shops & online stores',
    body: 'Online stores with FPX and card payments, products you can update yourself, and delivery or pickup options.',
    image: photo('clothing-store'),
    alt: 'A clothing boutique with shelves and rails',
    service: { to: '/services/ecommerce-website-malaysia', label: 'E-commerce websites' },
  },
]

export default function Industries() {
  return (
    <section id="industries" className="bg-sand py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            center
            eyebrow="Who we build for"
            title={
              <>
                Built for <span className="text-accent">your kind of business.</span>
              </>
            }
            intro="Pick yours to see what a website for your industry should include, and a concept site we designed for it."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={(i % 2) * 0.08}>
              <article className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl text-white sm:aspect-[16/11]">
                <Photo base={ind.image} alt={ind.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" aria-hidden="true" />
                <div className="relative p-6 md:p-8">
                  <h3 className="text-2xl font-semibold">{ind.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-[1.75] text-white/80">{ind.body}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
                    <Link to={ind.service.to} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-ink transition-colors hover:bg-accent hover:text-white">
                      {ind.service.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {ind.concept && (
                      <Link to={ind.concept.to} className="text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white">
                        See concept: {ind.concept.name}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] leading-relaxed text-ink/65">
            Not on the list? We build for all kinds of small businesses: tuition centres, workshops, studios, shops and more.{' '}
            <Link to="/services/website-design-kuala-lumpur" className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
              Website design in Kuala Lumpur
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
