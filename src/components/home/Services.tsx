import { Link } from 'react-router-dom'
import { Container, Kicker, Title, ArrowRight } from '../ui'

const services = [
  {
    title: 'Websites',
    desc: 'Business websites and landing pages that look great on a phone, load fast and turn visitors into WhatsApp enquiries.',
    price: 'From RM 1,500',
    href: '/services/website-design-kuala-lumpur',
  },
  {
    title: 'Online stores',
    desc: 'Shops your customers can browse and pay on directly, with FPX and card payments, delivery options and stock management.',
    price: 'From RM 6,500',
    href: '/services/ecommerce-website-malaysia',
  },
  {
    title: 'Social media & design',
    desc: 'Posts, posters, menus and packaging designed to match your website, so your brand looks the same everywhere.',
    price: 'From RM 150',
    href: '/services/social-media-design-malaysia',
  },
  {
    title: 'Care & hosting',
    desc: 'Hosting, SSL, backups, updates and small edits every month, so your website keeps working while you run the business.',
    price: 'RM 150 / month',
    href: '/#pricing',
  },
]

const industries = [
  { to: '/services/restaurant-website-design', label: 'Restaurants & cafés' },
  { to: '/services/spa-salon-website-design', label: 'Spas & salons' },
  { to: '/services/professional-services-website-design', label: 'Professional firms' },
  { to: '/services/website-redesign-malaysia', label: 'Website redesigns' },
  { to: '/services/landing-page-design-malaysia', label: 'Landing pages' },
  { to: '/services/website-design-kuala-lumpur', label: 'Website design in KL' },
]

export default function Services() {
  return (
    <section id="services" className="bg-ink py-24 text-white md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker tone="dark">What we do</Kicker>
            <Title className="mt-5 text-white">Everything your business needs to look good online.</Title>
          </div>
          <p className="max-w-md text-pretty text-[17px] leading-relaxed text-white/55 lg:col-span-4 lg:col-start-9">
            Most studios do websites or design. We do both, so your website, your Instagram and your printed menu all look like the
            same brand.
          </p>
        </div>

        <ul className="mt-16 border-b border-white/10 md:mt-24">
          {services.map((s) => (
            <li key={s.title}>
              <Link to={s.href} className="group grid gap-3 border-t border-white/10 py-8 md:grid-cols-12 md:items-center md:gap-6 md:py-10">
                <h3 className="font-display text-[30px] font-semibold tracking-[-0.035em] transition-colors group-hover:text-white/70 md:col-span-5 md:text-[44px]">
                  {s.title}
                </h3>
                <p className="max-w-md text-[16px] leading-relaxed text-white/55 md:col-span-4">{s.desc}</p>
                <p className="text-[16px] font-medium text-white/85 md:col-span-2 md:text-right">{s.price}</p>
                <span className="hidden h-11 w-11 place-items-center justify-self-end rounded-full border border-white/20 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-ink md:col-span-1 md:grid">
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-5 md:flex-row md:items-center">
          <p className="shrink-0 text-[15px] text-white/45">Websites for</p>
          <ul className="flex flex-wrap gap-2">
            {industries.map((i) => (
              <li key={i.to}>
                <Link
                  to={i.to}
                  className="inline-flex h-10 items-center rounded-full border border-white/15 px-4 text-[14px] text-white/75 transition-colors hover:border-white hover:text-white"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
