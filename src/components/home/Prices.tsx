import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title, TextLink, nb } from '../ui'
import { prices } from '../../data/prices'

const pages = [
  { to: '/services/restaurant-website-design', label: 'restaurants and cafés' },
  { to: '/services/spa-salon-website-design', label: 'spas and salons' },
  { to: '/services/professional-services-website-design', label: 'professional firms' },
]

export default function Prices() {
  return (
    <section id="pricing" className="pt-20 md:pt-32">
      <Container>
        <div id="services" className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          <Title className="lg:col-span-4">Prices</Title>
          <p className="max-w-[36em] text-pretty text-[17px] leading-relaxed text-ink/80 lg:col-span-8 lg:pt-2">
            You get a fixed quote before anything starts. Half to begin, half when it’s finished, with three rounds of revisions
            included.
          </p>
        </div>

        <ul className="mt-8 border-t border-ink md:mt-10">
          {prices.map((p) => (
            <li key={p.name} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 border-b border-ink/15 py-5 md:grid-cols-12 md:py-6">
              <h3 className="text-[19px] font-medium leading-snug tracking-[-0.01em] md:col-span-3 lg:col-span-4 lg:text-[22px]">
                {p.to ? (
                  <Link to={p.to} className="underline decoration-ink/25 decoration-1 underline-offset-[5px] transition-colors hover:text-accent hover:decoration-accent">
                    {p.name}
                  </Link>
                ) : (
                  p.name
                )}
              </h3>
              <p className="whitespace-nowrap text-right text-[17px] font-medium md:order-last md:col-span-3 lg:col-span-2 lg:pt-0.5 lg:text-[18px]">{p.price}</p>
              <p className="col-span-2 max-w-[32em] text-[16px] leading-relaxed text-ink/75 md:col-span-4 lg:pt-0.5">{nb(p.body)}</p>
              <p className="col-span-2 text-[16px] text-ink/65 lg:pt-0.5">{p.time}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-[44em] text-[16px] leading-relaxed text-ink/75">
          Already have a website? See <TextLink to="/services/website-redesign-malaysia">redesigns</TextLink>. There’s also more on
          websites for{' '}
          {pages.map((s, i) => (
            <Fragment key={s.to}>
              {i > 0 && (i === pages.length - 1 ? ' and ' : ', ')}
              <TextLink to={s.to}>{s.label}</TextLink>
            </Fragment>
          ))}
          .
        </p>
      </Container>
    </section>
  )
}
