import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Container, Title, TextLink, nb } from '../ui'
import { prices } from '../../data/prices'

const pages = [
  { to: '/services/restaurant-website-design', label: 'restaurants and cafés' },
  { to: '/services/spa-salon-website-design', label: 'spas and salons' },
  { to: '/services/professional-services-website-design', label: 'professional firms' },
]

const row = 'grid gap-x-6 gap-y-2 px-5 py-7 md:px-10 md:py-8 lg:grid-cols-12 lg:items-center'

export default function Prices() {
  return (
    <section id="pricing" className="relative rounded-t-[28px] bg-ink pb-24 pt-20 text-white md:pb-40 md:pt-32 lg:rounded-t-[40px]">
      <Container>
        <div id="services" className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Title size="xl">Prices</Title>
          <p className="max-w-[27em] text-pretty text-[18px] leading-relaxed text-white/70 md:text-[20px]">
            You get a fixed quote before anything starts. Half to begin, half when it’s finished, with three rounds of revisions
            included.
          </p>
        </div>
      </Container>

      <ul className="mx-auto mt-12 max-w-site border-t border-white/15 md:mt-20">
        {prices.map((p) => {
          const cells = (
            <>
              <h3 className="text-[32px] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[44px] lg:col-span-5 lg:text-[clamp(40px,3.5vw,60px)]">{p.name}</h3>
              <div className="max-w-[32em] text-[17px] leading-relaxed text-white/70 transition-colors group-hover:text-white lg:col-span-4">
                <p>{nb(p.body)}</p>
              </div>
              <div className="mt-2 lg:col-span-3 lg:mt-0 lg:text-right">
                <p className="text-[24px] font-medium leading-tight tracking-[-0.03em] md:text-[30px]">{nb(p.price)}</p>
                {p.time && <p className="mt-1 text-[16px] text-white/60 transition-colors group-hover:text-white">{p.time}</p>}
              </div>
            </>
          )
          return (
            <li key={p.name} className="border-b border-white/15">
              {p.to ? (
                <Link to={p.to} className={`group transition-colors duration-300 hover:bg-accent ${row}`}>
                  {cells}
                </Link>
              ) : (
                <div className={row}>{cells}</div>
              )}
            </li>
          )
        })}
      </ul>

      <Container className="mt-10 md:mt-14">
        <p className="max-w-[40em] text-[18px] leading-relaxed text-white/70">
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
