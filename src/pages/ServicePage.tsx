import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import GuideCard from '../components/GuideCard'
import Accordion from '../components/Accordion'
import Reveal from '../components/Reveal'
import { Showcase, ProjectTile } from '../components/Mockups'
import { Container, Kicker, Title, Btn, Check, ArrowLink } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { servicePages, type ServicePage as Page } from '../data/servicePages'
import { guideMeta } from '../data/guideMeta'
import { projects } from '../data/projects'
import { concepts } from '../data/concepts'
import { designItems } from '../data/designItems'
import { SITE_URL, whatsappLink } from '../data/site'
import { thumb } from '../lib/images'

const allWork = [...projects, ...concepts]

// Pages with no client example of their own borrow the closest one for
// their header picture; the design page shows design work instead.
const visualFallback: Record<string, string> = { 'ecommerce-website-malaysia': 'Ondeh Bakehouse' }
const DESIGN_SLUG = 'social-media-design-malaysia'
const designPicks = ['pigking-packaging', 'ascobeaut-banner', 'mrpig-packaging', 'ecofoya-sofa']

const steps = [
  { title: 'Free check', body: 'Tell us about your business on WhatsApp. We look at what you have and suggest what would help most.' },
  { title: 'Fixed quote', body: 'A clear scope and price before anything starts. 50% to begin, 50% on completion.' },
  { title: 'Build & launch', body: 'We design, build and refine with you, with three rounds of revisions included.' },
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
  const related = (page.guides ?? []).map((s) => guideMeta.find((g) => g.slug === s)).filter((g) => g !== undefined)
  const isDesign = page.slug === DESIGN_SLUG
  const lead = work[0] ?? allWork.find((w) => w.name === visualFallback[page.slug])
  const second = work[1] ?? lead
  const design = designPicks.map((p) => designItems.find((d) => d.image.includes(`/${p}.`))!).filter(Boolean)

  return (
    <>
      <SEO path={`/services/${page.slug}`} jsonLd={jsonLd(page)} />

      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { to: '/#services', label: 'Services' }, { label: page.label }]}
        title={`${page.heading} ${page.headingAccent}`}
        intro={page.intro}
      >
        <Btn to={whatsappLink(page.whatsapp)} arrow>
          Chat on WhatsApp
        </Btn>
        <Btn to="/#enquire" variant="outline">
          Free website check
        </Btn>
      </PageHeader>

      <Container>
        {isDesign ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {design.map((d) => (
              <div key={d.image} className="aspect-[4/5] overflow-hidden rounded-[18px] bg-stone md:rounded-[22px]">
                <img
                  src={thumb(d.image, 720)}
                  alt={`${d.title}, ${d.category.toLowerCase()} design by UPWRD`}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        ) : (
          lead && <Showcase project={lead} layout="wide" panelWidth="92vw" eager />
        )}
      </Container>

      {/* Includes */}
      <section className="py-24 md:py-36">
        <Container>
          <div className="max-w-3xl">
            <Kicker>What you get</Kicker>
            <Title className="mt-5">{page.includesTitle}</Title>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
            {page.includes.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.05}>
                <div className="border-t border-ink/15 pt-5">
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-ink/60">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Page-specific detail */}
      {page.details && (
        <section className="bg-stone py-24 md:py-36">
          <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <Kicker>Why it matters</Kicker>
              <Title size="md" className="mt-5">
                {page.details.heading}
              </Title>
              <div className="mt-6 space-y-5 text-pretty text-[17px] leading-relaxed text-ink/65">
                {page.details.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <Reveal className="lg:col-span-5 lg:col-start-8">
              {isDesign ? (
                <div className="aspect-[4/5] overflow-hidden rounded-[22px] bg-white">
                  <img src={thumb(design[1].image, 720)} alt={`${design[1].title}, ${design[1].category.toLowerCase()} design by UPWRD`} loading="lazy" className="h-full w-full object-cover object-top" />
                </div>
              ) : (
                second && <Showcase project={second} layout={second.mobile ? 'phone' : 'browser'} panelWidth="(min-width: 1024px) 38vw, 92vw" />
              )}
            </Reveal>
          </Container>
        </section>
      )}

      {/* Relevant work */}
      {work.length > 0 && (
        <section className={`py-24 md:py-36 ${page.details ? '' : 'bg-stone'}`}>
          <Container>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <Kicker>Relevant work</Kicker>
                <Title className="mt-5">See it in action.</Title>
              </div>
              <ArrowLink to="/work" className="shrink-0">
                All projects
              </ArrowLink>
            </div>
            <div className={`mt-14 grid gap-x-5 gap-y-12 md:mt-20 ${work.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {work.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.06}>
                  <ProjectTile
                    project={p}
                    layout={work.length > 2 ? 'browser' : 'standard'}
                    panelWidth={work.length > 2 ? '(min-width: 768px) 30vw, 92vw' : '(min-width: 768px) 46vw, 92vw'}
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Process + price */}
      <section className="py-24 md:py-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Kicker>How it works</Kicker>
            <Title className="mt-5">Three simple steps.</Title>
            <ol className="mt-12 border-b border-ink/10">
              {steps.map((s, i) => (
                <li key={s.title} className="grid gap-2 border-t border-ink/10 py-7 sm:grid-cols-[120px_1fr]">
                  <span className="text-[15px] text-ink/45">Step {i + 1}</span>
                  <div>
                    <h3 className="font-display text-[22px] font-semibold tracking-[-0.025em]">{s.title}</h3>
                    <p className="mt-1.5 max-w-md text-[16px] leading-relaxed text-ink/60">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-[22px] bg-ink p-8 text-white md:p-10">
              <p className="text-[15px] text-white/50">{page.price.label}</p>
              <p className="mt-3 font-display text-[44px] font-semibold leading-none tracking-[-0.04em] md:text-[52px]">{page.price.value}</p>
              <p className="mt-4 text-[15px] text-white/50">{page.price.note}</p>
              <ul className="mt-8 space-y-3 border-t border-white/10 pt-7 text-[15px] text-white/80">
                {['50% to start, 50% on completion', '3 rounds of revisions included', 'You own your website & domain'].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="text-white" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Btn to={whatsappLink(page.whatsapp)} variant="light">
                  Get a quote
                </Btn>
                <ArrowLink to="/#pricing" tone="dark">
                  All pricing
                </ArrowLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink/10 py-24 md:py-36">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Kicker>FAQ</Kicker>
            <Title className="mt-5">Common questions.</Title>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-ink/60">Have a question that isn’t answered here? Ask us directly.</p>
            <ArrowLink to={whatsappLink(page.whatsapp)} className="mt-7">
              Ask on WhatsApp
            </ArrowLink>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Accordion items={page.faqs} />
          </div>
        </Container>
      </section>

      {/* Related guides */}
      {related.length > 0 && (
        <section className="bg-stone py-24 md:py-36">
          <Container>
            <Kicker>Guides</Kicker>
            <Title className="mt-5">Helpful reading.</Title>
            <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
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
      <section className="border-t border-ink/10">
        <Container className="flex flex-col gap-5 py-14 md:flex-row md:items-center">
          <p className="shrink-0 text-[15px] text-ink/45">Also from UPWRD</p>
          <ul className="flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  to={`/services/${o.slug}`}
                  className="inline-flex h-10 items-center rounded-full border border-ink/15 px-4 text-[14px] text-ink/70 transition-colors hover:border-ink hover:text-ink"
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
