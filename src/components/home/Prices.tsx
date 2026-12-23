import { Link } from 'react-router-dom'
import { Container, Title, TextLink, nb } from '../ui'
import { prices, type Price } from '../../data/prices'

// Set like a menu: name and price on one line, what you get underneath.
function List({ title, items }: { title: string; items: Price[] }) {
  return (
    <div>
      <h3 className="text-[19px]">{title}</h3>
      <ul className="mt-5 space-y-7 md:mt-7 md:space-y-9">
        {items.map((p) => (
          <li key={p.name}>
            <h4 className="flex items-baseline justify-between gap-5 text-[23px] font-medium leading-tight md:text-[26px]">
              {p.to ? (
                <Link to={p.to} className="underline-offset-[6px] hover:underline hover:decoration-1">
                  {p.name}
                </Link>
              ) : (
                p.name
              )}
              <span className="shrink-0 font-normal">{nb(p.price)}</span>
            </h4>
            <p className="mt-1.5 max-w-[30em] text-pretty">
              {nb(p.body)} {p.time}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Prices() {
  return (
    <section id="pricing" className="pt-24 md:pt-36">
      <Container>
        <div id="services">
          <Title>Prices</Title>
          <p className="mt-4 max-w-[33em] text-pretty">
            We agree one price before we start. You pay half to begin and half when it’s finished, and you can ask for three rounds of
            changes.
          </p>
        </div>
        <div className="mt-12 grid gap-14 md:mt-16 lg:grid-cols-2 lg:gap-24 xl:gap-36">
          <List title="Websites" items={prices.filter((p) => p.group === 'websites')} />
          <List title="Design and upkeep" items={prices.filter((p) => p.group === 'design')} />
        </div>
        <p className="mt-12 max-w-[40em] md:mt-16">
          Already have a website? We do <TextLink to="/services/website-redesign-malaysia">redesigns</TextLink>. We also have pages on
          websites for <TextLink to="/services/restaurant-website-design">restaurants and cafés</TextLink>,{' '}
          <TextLink to="/services/spa-salon-website-design">spas and salons</TextLink> and{' '}
          <TextLink to="/services/professional-services-website-design">professional firms</TextLink>.
        </p>
      </Container>
    </section>
  )
}
