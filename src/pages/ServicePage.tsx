import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import PageBanner from '../components/PageBanner'
import ProjectCard from '../components/ProjectCard'
import GuideCard from '../components/GuideCard'
import Accordion from '../components/Accordion'
import Reveal from '../components/Reveal'
import { Container, SectionTitle, Eyebrow, Btn, Photo, Check } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { servicePages, type ServicePage as Page } from '../data/servicePages'
import { guideMeta } from '../data/guideMeta'
import { projects } from '../data/projects'
import { concepts } from '../data/concepts'
import { fallbackServiceImage, serviceImages } from '../data/pageImages'
import { SITE_URL, whatsappLink } from '../data/site'
import { photo } from '../lib/images'

const allWork = [...projects, ...concepts]

const steps = [
  { n: '01', title: 'Free check', body: 'Tell us about your business on WhatsApp. We look at what you have and suggest what would help most.' },
  { n: '02', title: 'Fixed quote', body: 'A clear scope and price before anything starts. 50% to begin, 50% on completion.' },
  { n: '03', title: 'Build & launch', body: 'We design, build and refine with you — three rounds of revisions included.' },
]

function jsonLd(page: Page) {
  const url = `${SITE_URL}/services/${page.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.label,
        description: page.intro,
        url,
        areaServed: [
          { '@type': 'City', name: 'Kuala Lumpur' },
          { '@type': 'State', name: 'Selangor' },
          { '@type': 'Country', name: 'Malaysia' },
        ],
        provider: { '@type': 'ProfessionalService', name: 'UPWRD Studio', url: SITE_URL },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: page.label, item: url },
        ],
      },
    ],
  }
}

export default function ServicePage() {
  const { slug } = useParams()
  const page = servicePages.find((p) => p.slug === slug)
  if (!page) return <NotFoundPage />

  const work = page.work.map((name) => allWork.find((w) => w.name === name)).filter((w) => w !== undefined)
  const others = servicePages.filter((p) => p.slug !== page.slug)
  const related = (page.guides ?? []).map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)
  const banner = serviceImages[page.slug] ?? fallbackServiceImage
  const detailImage = work[0] ? { base: work[0].cover, alt: `${work[0].name}, a website by UPWRD` } : { base: photo('wireframe'), alt: 'Sketching a website layout' }

  return (
    <>
      <SEO path={`/services/${page.slug}`} jsonLd={jsonLd(page)} />

      <PageBanner
        image={banner.base}
        imageAlt={banner.alt}
        eyebrow={page.eyebrow}
        title={
          <>
            {page.heading} <span className="text-accent-soft">{page.headingAccent}</span>
          </>
        }
        intro={page.intro}
        crumbs={[{ to: '/', label: 'Home' }, { to: '/#services', label: 'Services' }, { label: page.label }]}
      >
        <Btn to={whatsappLink(page.whatsapp)}>Chat on WhatsApp</Btn>
        <Btn to="/#enquire" variant="outline-light">
          Free Website Check
        </Btn>
      </PageBanner>

      {/* Includes */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <Reveal>
            <SectionTitle center eyebrow="What you get" title={page.includesTitle} />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.includes.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.06} className="h-full">
                <div className="h-full rounded-2xl bg-sand p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-sm font-semibold text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-[1.8] text-ink/65">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Page-specific detail */}
      {page.details && (
        <section className="bg-sand py-20 md:py-28">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl shadow-ink/10">
                <Photo base={detailImage.base} alt={detailImage.alt} className="h-full w-full object-cover object-top" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow>Why it matters</Eyebrow>
              <h2 className="mt-4 text-[26px] font-semibold leading-[1.25] md:text-[34px]">{page.details.heading}</h2>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.85] text-ink/70">
                {page.details.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Relevant work */}
      {work.length > 0 && (
        <section className="bg-ink py-20 text-white md:py-28">
          <Container>
            <Reveal>
              <SectionTitle center tone="dark" eyebrow="Relevant work" title="See it in action" />
            </Reveal>
            <div className={`mx-auto mt-12 grid gap-12 md:gap-6 ${work.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-md'}`}>
              {work.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.08}>
                  <ProjectCard project={p} tone="dark" />
                </Reveal>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Btn to="/work" variant="white">
                See All Our Work
              </Btn>
            </div>
          </Container>
        </section>
      )}

      {/* Process + price */}
      <section className="bg-white py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionTitle eyebrow="How it works" title={<>Three simple <span className="text-accent">steps</span></>} />
            </Reveal>
            <ol className="mt-10 space-y-8">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.06}>
                  <li className="flex gap-6">
                    <span className="num-outline w-[72px] shrink-0 text-[48px] font-medium leading-none" aria-hidden="true">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{s.title}</h3>
                      <p className="mt-1.5 max-w-md text-[15px] leading-[1.8] text-ink/65">{s.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl bg-ink p-8 text-white md:p-10">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent-soft">{page.price.label}</p>
              <p className="mt-3 text-4xl font-semibold md:text-5xl">{page.price.value}</p>
              <p className="mt-3 text-sm text-white/60">{page.price.note}</p>
              <ul className="mt-7 space-y-2.5 border-t border-white/10 pt-6 text-sm text-white/80">
                {['50% to start, 50% on completion', '3 rounds of revisions included', 'You own your website & domain'].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="text-accent-soft" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Btn to={whatsappLink(page.whatsapp)}>Get a Quote</Btn>
                <Link to="/#pricing" className="text-sm text-white/70 underline decoration-white/30 underline-offset-4 hover:text-white">
                  All pricing
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-sand py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:order-2 lg:col-span-5">
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="mt-4 text-[28px] font-semibold leading-[1.25] md:text-[36px]">
              Common <span className="text-accent">questions</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-ink/65">Have a question that isn’t answered here? Ask us on WhatsApp.</p>
            <Btn to={whatsappLink(page.whatsapp)} className="mt-7">
              Ask on WhatsApp
            </Btn>
          </Reveal>
          <Reveal delay={0.1} className="lg:order-1 lg:col-span-7">
            <Accordion items={page.faqs} />
          </Reveal>
        </Container>
      </section>

      {/* Related guides */}
      {related.length > 0 && (
        <section className="bg-white py-20 md:py-28">
          <Container>
            <Reveal>
              <SectionTitle eyebrow="Guides" title={<>Helpful <span className="text-accent">reading</span></>} />
            </Reveal>
            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
              {related.map((g, i) => (
                <Reveal key={g.slug} delay={i * 0.06} className="h-full">
                  <GuideCard guide={g} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Other services */}
      <section className="border-t border-ink/10 bg-white">
        <Container className="py-14">
          <p className="text-center text-[12px] font-medium uppercase tracking-[0.12em] text-accent">Also from UPWRD</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  to={`/services/${o.slug}`}
                  className="inline-block rounded-full border border-ink/15 px-4 py-2 text-sm text-ink/75 transition-colors hover:border-accent hover:text-accent"
                >
                  {o.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
