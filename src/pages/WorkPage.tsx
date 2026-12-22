import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { Showcase, BrowserWindow, ProjectTile } from '../components/Mockups'
import { Container, Kicker, Title, Btn, ArrowLink, ArrowUpRight } from '../components/ui'
import { projects, type Project } from '../data/projects'
import { concepts } from '../data/concepts'
import { designItems } from '../data/designItems'
import { thumb } from '../lib/images'

function CaseStudy({ p }: { p: Project }) {
  return (
    <article className="border-t border-ink/10 py-16 first:border-t-0 first:pt-0 md:py-24">
      <Reveal>
        {p.url ? (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Visit the ${p.name} website`}>
            <Showcase project={p} layout="wide" panelWidth="92vw" />
          </a>
        ) : (
          <div className="group">
            <Showcase project={p} layout="wide" panelWidth="92vw" />
          </div>
        )}
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[32px] font-semibold tracking-[-0.035em] md:text-[40px]">{p.name}</h2>
          <p className="mt-1.5 text-[16px] text-ink/50">{p.category}</p>
        </div>
        <div className="lg:col-span-5">
          <p className="text-pretty text-[17px] leading-relaxed text-ink/70">{p.desc}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/10 px-3 py-1 text-[13px] text-ink/60">
                {t}
              </li>
            ))}
          </ul>
        </div>
        {p.url && (
          <div className="lg:col-span-3 lg:text-right">
            <Btn to={p.url} variant="outline">
              Visit website <ArrowUpRight />
            </Btn>
          </div>
        )}
      </div>

      {p.details && (
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {p.details.map((d, i) => (
            <Reveal key={d.kind} delay={i * 0.06}>
              <div className="rounded-[18px] p-[6%] md:rounded-[22px]" style={{ backgroundColor: p.tint }}>
                <BrowserWindow name={p.shot} kind={d.kind} alt={d.alt} sizes="(min-width: 768px) 40vw, 80vw" />
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </article>
  )
}

const designPicks = ['pigking-boxes', 'ascobeaut-banner', 'pigking-curry-packaging', 'ecofoya-mattress']

export default function WorkPage() {
  const design = designPicks.map((p) => designItems.find((d) => d.image.includes(`/${p}.`))!).filter(Boolean)

  return (
    <>
      <SEO path="/work" />
      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Work' }]}
        title="Websites we’ve designed and built."
        intro="Restaurants, a steakhouse and wine bar, and a corporate trust company: real client websites, live today."
      />

      <Container className="pb-12 md:pb-20">
        {projects.map((p) => (
          <CaseStudy key={p.name} p={p} />
        ))}
      </Container>

      <section id="concepts" className="bg-stone py-24 md:py-36">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>Concept sites</Kicker>
              <Title className="mt-5">What we’d build for your industry.</Title>
            </div>
            <p className="max-w-md text-pretty text-[17px] leading-relaxed text-ink/60 lg:col-span-4 lg:col-start-9">
              Self-initiated sites for fictional businesses, each with a working feature. Open one and click around.
            </p>
          </div>
          <div className="mt-14 grid gap-x-5 gap-y-12 md:mt-20 md:grid-cols-3">
            {concepts.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06}>
                <ProjectTile project={c} layout="phone" panelWidth="(min-width: 768px) 30vw, 92vw" as="h2" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-36">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Kicker>Design</Kicker>
              <Title className="mt-5 max-w-2xl">And the design around the website.</Title>
            </div>
            <ArrowLink to="/design" className="shrink-0">
              See all design work
            </ArrowLink>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-4 md:gap-4">
            {design.map((d) => (
              <div key={d.image} className="aspect-[4/5] overflow-hidden rounded-[14px] bg-stone md:rounded-[18px]">
                <img src={thumb(d.image, 720)} alt={`${d.title}, ${d.category.toLowerCase()} design by UPWRD`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
