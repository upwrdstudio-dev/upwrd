import { Container, Kicker, Title, ArrowLink } from '../ui'
import Reveal from '../Reveal'
import { designItems } from '../../data/designItems'
import { thumb } from '../../lib/images'

// A fixed pick so the home page looks the same on every visit (the design
// page shuffles the full set).
const pick = (names: string[]) => names.map((p) => designItems.find((d) => d.image.includes(`/${p}.`))!).filter(Boolean)
const tiles = pick(['pigking-packaging', 'ecofoya-sofa', 'mrpig-packaging', 'ascobeaut-banner', 'pigking-boxes', 'cabinetry-poster', 'pigking-curry-packaging', 'pigking-promo'])
const banners = pick(['butcher-mothersday', 'butcher-1212sale'])
const alt = (d: (typeof tiles)[number]) => `${d.title}, ${d.category.toLowerCase()} design by UPWRD`

export default function DesignWork() {
  return (
    <section id="design" className="py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Design</Kicker>
            <Title className="mt-5">Design for everything around your website.</Title>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-md text-pretty text-[17px] leading-relaxed text-ink/60">
              Social media campaigns, posters, packaging and menus for F&amp;B, beauty and furniture brands.
            </p>
            <ArrowLink to="/design" className="mt-6">
              See all design work
            </ArrowLink>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-4 md:gap-4">
          {tiles.map((item, i) => (
            <Reveal key={item.image} delay={(i % 4) * 0.05}>
              <figure className="aspect-[4/5] overflow-hidden rounded-[14px] bg-stone md:rounded-[18px]">
                <img src={thumb(item.image, 720)} alt={alt(item)} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-3 grid gap-3 md:mt-4 md:grid-cols-2 md:gap-4">
          {banners.map((item) => (
            <figure key={item.image} className="overflow-hidden rounded-[14px] bg-stone md:rounded-[18px]">
              <img src={thumb(item.image, 720)} alt={alt(item)} loading="lazy" decoding="async" className="block h-auto w-full" />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
