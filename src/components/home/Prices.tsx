import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title, TextLink, nb } from '../ui'
import { prices } from '../../data/prices'

const pages = [
  { to: '/services/restaurant-website-design', label: 'restaurants and cafés' },
  { to: '/services/spa-salon-website-design', label: 'spas and salons' },
  { to: '/services/professional-services-website-design', label: 'professional firms' },
]

const row = 'grid gap-x-6 gap-y-2 py-6 md:py-7 lg:grid-cols-12 lg:items-baseline'

export default function Prices() {
  return (
    <section id="pricing" className="pt-24 md:pt-40">
      <Container>
        <div id="services" className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Title>Prices</Title>
          <p className="max-w-[34em] text-pretty text-[17px] leading-relaxed text-ink/75">
            You get a fixed quote before anything starts. Half to begin, half when it’s finished, with three rounds of revisions
            included.
          </p>
        </div>

        <ul className="mt-9 border-t border-ink/15 md:mt-12">
        {prices.map((p) => {
          const cells = (
            <>
              <h3 className="text-[22px] font-medium leading-tight tracking-[-0.025em] transition-colors group-hover:text-accent md:text-[26px] lg:col-span-4">{p.name}</h3>
              <div className="max-w-[32em] text-[17px] leading-relaxed text-ink/70 lg:col-span-5">
                <p>{nb(p.body)}</p>
              </div>
              <div className="mt-1 lg:col-span-3 lg:mt-0 lg:text-right">
                <p className="text-[20px] font-medium leading-tight tracking-[-0.02em] md:text-[22px]">{nb(p.price)}</p>
                {p.time && <p className="mt-1 text-[16px] text-ink/60">{p.time}</p>}
              </div>
            </>
          )
          return (
            <li key={p.name} className="border-b border-ink/15">
              {p.to ? (
                <Link to={p.to} className={`group ${row}`}>
                  {cells}
                </Link>
              ) : (
                <div className={row}>{cells}</div>
              )}
            </li>
          )
        })}
        </ul>

        <p className="mt-8 max-w-[40em] text-[17px] leading-relaxed text-ink/75">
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
