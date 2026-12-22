import { Container, SectionTitle, Btn, Check, Photo, Eyebrow } from '../ui'
import Reveal from '../Reveal'
import { photo } from '../../lib/images'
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

const addOns = [
  {
    name: 'Social Media Design',
    price: 'RM 800',
    unit: 'per month · 8 posts',
    items: ['On-brand posts, ready to publish', 'Single designs from RM 150', 'Posters, menus & packaging on request'],
    ask: "Hi UPWRD! I'm interested in monthly social media design.",
    image: photo('phone'),
    alt: 'Scrolling through apps on a phone',
  },
  {
    name: 'Care Plan',
    price: 'RM 150',
    unit: 'per month',
    items: ['Hosting, SSL & daily backups', 'Security & plugin updates', 'Small edits each month', 'Care Plus with priority edits: RM 300/mo'],
    ask: "Hi UPWRD! I'd like to know more about the Care Plan.",
    image: photo('analytics'),
    alt: 'Website analytics on a laptop',
  },
]

const terms = ['50% to start, 50% on completion', '3 rounds of revisions included', 'You own your website & domain']

function PackageCard({ p }: { p: Package }) {
  const dark = p.popular
  return (
    <article className={`relative flex h-full flex-col rounded-2xl p-8 ${dark ? 'bg-ink text-white shadow-2xl shadow-ink/30' : 'border border-ink/10 bg-white'}`}>
      {p.popular && (
        <span className="absolute -top-3.5 left-8 rounded-full bg-accent px-4 py-1 text-xs font-medium text-white">Most popular</span>
      )}
      <h3 className="text-lg font-semibold">{p.name}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-white/65' : 'text-ink/60'}`}>{p.blurb}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className={`text-sm ${dark ? 'text-white/60' : 'text-ink/55'}`}>{p.from ? 'from RM' : 'RM'}</span>
        <span className="text-5xl font-semibold tracking-[-0.02em]">{p.price}</span>
      </p>
      <p className={`mt-1 text-[13px] ${dark ? 'text-accent-soft' : 'text-accent'}`}>{p.timeline}</p>
      <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-sm ${dark ? 'border-white/10' : 'border-ink/10'}`}>
        {p.items.map((it) => (
          <li key={it} className="flex gap-2.5">
            <Check className={dark ? 'text-accent-soft' : 'text-accent'} />
            {it}
          </li>
        ))}
      </ul>
      <Btn to={whatsappLink(`Hi UPWRD! I'm interested in the ${p.name} package.`)} variant={dark ? 'primary' : 'outline'} className="mt-8 w-full">
        Ask About This
      </Btn>
    </article>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            center
            eyebrow="Pricing"
            title={
              <>
                Clear prices, <span className="text-accent">no surprises.</span>
              </>
            }
            intro="Fixed quotes agreed before we start. Bigger or unusual projects are scoped with you on a quick call."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          {websites.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <PackageCard p={p} />
            </Reveal>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-ink/65">
          {terms.map((t) => (
            <li key={t} className="flex gap-2">
              <Check />
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {addOns.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.08} className="h-full">
              <a
                href={whatsappLink(a.ask)}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid h-full overflow-hidden rounded-2xl bg-sand sm:grid-cols-[42%_1fr]"
              >
                <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto">
                  <Photo base={a.image} alt={a.alt} sizes="(min-width: 768px) 20vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent">Add-on</p>
                  <h3 className="mt-2 text-lg font-semibold">{a.name}</h3>
                  <p className="mt-1">
                    <span className="text-2xl font-semibold">{a.price}</span> <span className="text-sm text-ink/55">{a.unit}</span>
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-ink/75">
                    {a.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <Check />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-block text-sm font-medium text-accent group-hover:underline">Ask on WhatsApp →</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="relative mt-14 overflow-hidden rounded-2xl bg-ink text-white">
            <Photo base={photo('team-table')} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" aria-hidden="true" />
            <div className="relative flex flex-col gap-10 p-8 md:flex-row md:items-center md:justify-between md:p-14">
              <div className="max-w-lg">
                <Eyebrow tone="dark">Signature bundle</Eyebrow>
                <h3 className="mt-4 text-[30px] font-semibold leading-tight md:text-[40px]">
                  Digital <span className="text-accent-soft">Foundation</span>
                </h3>
                <p className="mt-4 text-[15px] leading-[1.8] text-white/75">
                  A Business Website plus three months of social media design, so your brand looks the same on your website and
                  your socials from day one.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {['Business Website', '3 months social design', '8 posts / month'].map((x) => (
                    <li key={x} className="rounded-full border border-white/25 px-3 py-1 text-xs text-white/80">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="shrink-0 md:text-right">
                <p className="text-sm text-white/55 line-through">RM 6,200 separately</p>
                <p className="mt-1 flex items-baseline gap-1.5 md:justify-end">
                  <span className="text-sm text-white/65">RM</span>
                  <span className="text-5xl font-semibold">5,200</span>
                </p>
                <p className="mt-1 text-sm text-accent-soft">Save RM 1,000</p>
                <Btn to={whatsappLink("Hi UPWRD! I'm interested in the Digital Foundation bundle.")} className="mt-6">
                  Ask on WhatsApp
                </Btn>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
