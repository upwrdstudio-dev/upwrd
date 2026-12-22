import { Link } from 'react-router-dom'
import { Container, SectionTitle, Photo, Check, ArrowRight } from '../ui'
import Reveal from '../Reveal'
import { photo } from '../../lib/images'

const services = [
  {
    title: 'Website Development',
    desc: 'Fast, considered websites designed to turn visitors into enquiries, and easy for your team to keep up to date.',
    items: ['Business & landing pages', 'Website redesigns', 'Google & WhatsApp setup', 'Ongoing maintenance'],
    from: 'RM 1,500',
    image: photo('laptop-site'),
    alt: 'A business website open on a laptop',
    href: '/services/website-design-kuala-lumpur',
  },
  {
    title: 'Online Stores',
    desc: 'E-commerce websites your customers can browse and pay on directly, with FPX and card payments built in.',
    items: ['Product & stock management', 'FPX & card payments', 'Delivery & pickup options', 'Order walkthrough'],
    from: 'RM 6,500',
    image: photo('shop-counter'),
    alt: 'A customer paying by phone at a shop counter',
    href: '/services/ecommerce-website-malaysia',
  },
  {
    title: 'Design',
    desc: 'Social media, marketing materials and brand assets: on-brand, consistent and ready to publish.',
    items: ['Social media design', 'Posters & banners', 'Packaging & menus', 'Brand asset kits'],
    from: 'RM 150',
    image: photo('swatches'),
    alt: 'Colour swatches and design work on a desk',
    href: '/services/social-media-design-malaysia',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            center
            eyebrow="What we do"
            title={
              <>
                Websites & design, <span className="text-accent">made to work together.</span>
              </>
            }
            intro="Most studios do one or the other. We do both, so your website and your social media look and feel like the same brand."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-sand">
                <Link to={s.href} tabIndex={-1} aria-hidden="true" className="block aspect-[4/3] overflow-hidden">
                  <Photo base={s.image} alt="" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent">From {s.from}</p>
                  <h3 className="mt-2 text-xl font-semibold">
                    <Link to={s.href} className="transition-colors hover:text-accent">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-ink/65">{s.desc}</p>
                  <ul className="mt-5 flex-1 space-y-2 text-sm text-ink/80">
                    {s.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <Check />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={s.href}
                    className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-accent-deep"
                  >
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
