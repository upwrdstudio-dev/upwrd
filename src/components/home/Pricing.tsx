import { Container, Kicker, Title, Btn, Check, ArrowRight } from '../ui'
import Reveal from '../Reveal'
import { whatsappLink } from '../../data/site'

type Package = {
  name: string
  price: string
  from?: boolean
  timeline: string
  blurb: string
  items: string[]
  popular?: boolean
}

const websites: Package[] = [
  {
    name: 'Landing Page',
    price: '1,500',
    timeline: 'About 1 week',
    blurb: 'One focused page that turns visitors into WhatsApp enquiries.',
    items: ['Single-page, mobile-first design', 'WhatsApp & enquiry buttons', 'Google Maps & basic SEO', 'Copywriting included'],
  },
  {
    name: 'Business Website',
    price: '3,800',
    from: true,
    timeline: '3–4 weeks',
    blurb: 'A complete 5–8 page site that builds trust and ranks on Google.',
    items: ['Everything in Landing Page', 'Up to 8 pages', 'SEO setup & Google Business link', 'Menu, services or portfolio pages', 'Easy to update yourself'],
    popular: true,
  },
  {
    name: 'E-commerce',
    price: '6,500',
    from: true,
    timeline: '6–8 weeks',
    blurb: 'An online store your customers can browse and pay on directly.',
    items: ['FPX & card payments', 'Product & stock management', 'Delivery & shipping setup', 'Order management walkthrough'],
  },
]

const extras = [
  {
    label: 'Add-on',
    name: 'Social Media Design',
    price: 'RM 800',
    unit: '/ month',
    body: '8 on-brand posts a month, ready to publish. Single designs from RM 150; posters, menus and packaging on request.',
    ask: "Hi UPWRD! I'm interested in monthly social media design.",
  },
  {
    label: 'Add-on',
    name: 'Care Plan',
    price: 'RM 150',
    unit: '/ month',
    body: 'Hosting, SSL, daily backups, security updates and small edits each month. Care Plus with priority edits: RM 300.',
    ask: "Hi UPWRD! I'd like to know more about the Care Plan.",
  },
  {
    label: 'Bundle · save RM 1,000',
    name: 'Digital Foundation',
    price: 'RM 5,200',
    unit: '',
    body: 'A Business Website plus three months of social media design, so your website and socials match from day one.',
    ask: "Hi UPWRD! I'm interested in the Digital Foundation bundle.",
  },
]

const terms = ['50% to start, 50% on completion', '3 rounds of revisions included', 'You own your website & domain']

function PackageCard({ p }: { p: Package }) {
  const dark = p.popular
  return (
    <article className={`flex h-full flex-col rounded-[22px] p-7 md:p-9 ${dark ? 'bg-ink text-white' : 'border border-ink/10 bg-white'}`}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em]">{p.name}</h3>
        {p.popular && <span className="rounded-full bg-white/10 px-3 py-1 text-[13px] text-white/80">Most popular</span>}
      </div>
      <p className={`mt-2 text-[15px] leading-relaxed ${dark ? 'text-white/55' : 'text-ink/55'}`}>{p.blurb}</p>
      <p className="mt-10 flex items-baseline gap-2">
        <span className={`text-[15px] ${dark ? 'text-white/50' : 'text-ink/50'}`}>{p.from ? 'from RM' : 'RM'}</span>
        <span className="font-display text-[56px] font-semibold leading-none tracking-[-0.04em]">{p.price}</span>
      </p>
      <p className={`mt-3 text-[14px] ${dark ? 'text-white/50' : 'text-ink/50'}`}>{p.timeline}</p>
      <ul className={`mt-8 flex-1 space-y-3 border-t pt-7 text-[15px] ${dark ? 'border-white/10 text-white/80' : 'border-ink/10 text-ink/75'}`}>
        {p.items.map((it) => (
          <li key={it} className="flex gap-3">
            <Check className={dark ? 'text-white' : 'text-ink'} />
            {it}
          </li>
        ))}
      </ul>
      <Btn to={whatsappLink(`Hi UPWRD! I'm interested in the ${p.name} package.`)} variant={dark ? 'light' : 'outline'} className="mt-9 w-full">
        Ask about this
      </Btn>
    </article>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Pricing</Kicker>
            <Title className="mt-5">Clear prices, agreed before we start.</Title>
          </div>
          <p className="max-w-md text-pretty text-[17px] leading-relaxed text-ink/60 lg:col-span-4 lg:col-start-9">
            Fixed quotes, no hourly billing and no surprise invoices. Bigger or unusual projects are scoped with you on a quick call.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
          {websites.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06} className="h-full">
              <PackageCard p={p} />
            </Reveal>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-ink/60">
          {terms.map((t) => (
            <li key={t} className="flex gap-2.5">
              <Check />
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {extras.map((x, i) => (
            <Reveal key={x.name} delay={i * 0.06} className="h-full">
              <a
                href={whatsappLink(x.ask)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[22px] bg-stone p-7 transition-colors hover:bg-stone-dark md:p-8"
              >
                <p className="text-[14px] text-ink/50">{x.label}</p>
                <h3 className="mt-3 font-display text-[21px] font-semibold tracking-[-0.02em]">{x.name}</h3>
                <p className="mt-1">
                  <span className="font-display text-[28px] font-semibold tracking-[-0.03em]">{x.price}</span>
                  {x.unit && <span className="ml-1 text-[15px] text-ink/50">{x.unit}</span>}
                </p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/60">{x.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium">
                  Ask on WhatsApp <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
