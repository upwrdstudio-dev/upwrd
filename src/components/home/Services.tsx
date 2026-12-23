import { Link } from 'react-router-dom'
import { Arrow, Container, TextLink, Title, nb } from '../ui'
import { Pic } from '../Pic'
import { prices } from '../../data/prices'

const find = (name: string) => prices.find((p) => p.name === name)!
const small = ['Website and social together', 'Social media design', 'Single design', 'Care plan'].map(find)

const card = 'group relative isolate flex flex-col overflow-hidden rounded-card p-7 md:p-9'
const lift = 'transition-transform duration-700 ease-out-expo group-hover:-translate-y-2'

function Head({ name, tone = 'text-ink/65' }: { name: string; tone?: string }) {
  const p = find(name)
  return (
    <>
      <h3 className="display-sm whitespace-nowrap text-[27px] md:text-[34px]">
        {/* The whole card is the link. */}
        <Link to={p.to!} className="after:absolute after:inset-0 after:z-10">
          {p.name}
        </Link>
      </h3>
      <Arrow className="absolute right-7 top-8 h-5 w-5 -rotate-45 transition-transform duration-500 ease-out-expo group-hover:rotate-0 md:right-9 md:top-11" />
      <p className="mt-1 text-[20px] font-medium md:text-[22px]">{nb(p.price)}</p>
      <p className={`mt-4 max-w-[25em] text-pretty ${tone}`}>
        {nb(p.body)} {p.time}
      </p>
    </>
  )
}

export default function Services() {
  return (
    <section id="pricing" className="relative z-10 !scroll-mt-8 pb-8">
      <Container>
        <div id="services" className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[1.35fr_1fr]">
          <Title size="xl">What we build, and what it costs</Title>
          <p className="max-w-[30em] text-pretty text-ink/70 lg:justify-self-end lg:text-[20px]">
            One price, agreed before we start. You pay half to begin and half when it’s finished, with three rounds of changes included.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(420px,auto))]">
          <div className={`${card} bg-accent text-white lg:col-span-7 lg:row-span-2`}>
            <Head name="Business website" tone="text-white/85" />
            <div className="relative -mb-9 -mr-16 mt-9 md:-mr-24 md:mt-auto md:pt-10">
              <Pic
                id="chihao-home"
                alt="Website we made for Chi Hao, a Chinese restaurant in TTDI"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className={`block h-auto w-full rounded-t-[14px] shadow-[0_30px_80px_-20px_rgba(0,0,0,.55)] md:rounded-t-[20px] ${lift}`}
              />
            </div>
          </div>

          <div className={`${card} bg-night text-white max-lg:min-h-[400px] lg:col-span-5`}>
            <div className="max-w-[56%] md:max-w-[52%]">
              <Head name="Landing page" tone="text-white/70" />
            </div>
            <div className={`absolute right-6 top-20 -z-10 w-[33%] max-w-[230px] overflow-hidden rounded-[22px] ring-1 ring-white/15 md:right-10 md:w-[34%] md:rounded-[30px] ${lift}`}>
              <Pic id="brick-phone" alt="Website we made for The Brick, on a phone" sizes="230px" />
            </div>
          </div>

          <div className={`${card} bg-fog max-lg:min-h-[440px] lg:col-span-5`}>
            <Head name="Online store" />
            <div className={`absolute -bottom-4 right-0 -z-10 w-[58%] max-w-[360px] md:-right-2 md:w-[56%] lg:w-[270px] ${lift}`}>
              <Pic id="pigking-cutout" alt="PigKing blind boxes we designed" sizes="360px" />
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:mt-5 md:gap-5 xl:grid-cols-4">
          {small.map((p) => (
            <div key={p.name} className="group relative rounded-card bg-fog p-7 transition-colors hover:bg-[#EBEBE8]">
              <h3 className="text-[19px] font-semibold leading-snug">
                {p.to ? (
                  <Link to={p.to} className="after:absolute after:inset-0">
                    {p.name}
                  </Link>
                ) : (
                  p.name
                )}
              </h3>
              <p className="mt-0.5 text-[19px] font-medium text-accent">{nb(p.price)}</p>
              <p className="mt-4 text-pretty text-[16px] leading-[1.55] text-ink/70">{nb(p.body)}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-[44em] text-pretty text-ink/75 md:mt-12">
          Already have a website? We do <TextLink to="/services/website-redesign-malaysia">redesigns</TextLink>. We also make websites for{' '}
          <TextLink to="/services/restaurant-website-design">restaurants and cafés</TextLink>,{' '}
          <TextLink to="/services/spa-salon-website-design">spas and salons</TextLink> and{' '}
          <TextLink to="/services/professional-services-website-design">professional firms</TextLink>.
        </p>
      </Container>
    </section>
  )
}
