import { Container, Btn } from '../ui'
import Reveal from '../Reveal'

const items = [
  {
    n: '01',
    title: 'Our Services',
    body: 'Websites, online stores and design for small businesses, planned together so your brand looks the same everywhere.',
    cta: 'View Services',
    to: '/#services',
  },
  {
    n: '02',
    title: 'Our Work',
    body: 'Restaurants, a wine bar, a seafood house and a trust company: real client websites that are live today.',
    cta: 'See Our Work',
    to: '/work',
  },
  {
    n: '03',
    title: 'Free Website Check',
    body: 'Send us your website or Instagram. We reply on WhatsApp with honest, practical suggestions.',
    cta: 'Get a Free Check',
    to: '/#enquire',
  },
]

// Three quick routes into the site, right under the hero.
export default function QuickLinks() {
  return (
    <section className="bg-white py-20 md:py-24">
      <h2 className="sr-only">Start here</h2>
      <Container className="grid gap-14 md:grid-cols-3 md:gap-8">
        {items.map((it, i) => (
          <Reveal key={it.n} delay={i * 0.08} className="text-center">
            <p className="num-outline text-[84px] font-medium leading-none" aria-hidden="true">
              {it.n}
            </p>
            <h3 className="mt-3 text-[15px] font-semibold uppercase tracking-[0.12em]">{it.title}</h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-[1.8] text-ink/65">{it.body}</p>
            <Btn to={it.to} variant="outline" className="mt-6 !px-6 !py-2.5 !text-[13px]">
              {it.cta}
            </Btn>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
