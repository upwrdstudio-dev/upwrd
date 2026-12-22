import SEO from '../components/SEO'
import PageBanner from '../components/PageBanner'
import BrowserFrame from '../components/BrowserFrame'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { Container, SectionTitle, Btn, Photo } from '../components/ui'
import { projects, type Project } from '../data/projects'
import { concepts } from '../data/concepts'
import { photo } from '../lib/images'

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1
  return (
    <section className={i % 2 === 0 ? 'bg-white' : 'bg-sand'}>
      <Container className="grid items-center gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-14">
        <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          {p.url ? (
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Visit the ${p.name} website`}>
              <BrowserFrame image={p.image} alt={`${p.name} website, full page`} url={p.url} />
            </a>
          ) : (
            <div className="group">
              <BrowserFrame image={p.image} alt={`${p.name} website, full page`} />
            </div>
          )}
          <p className="mt-3 text-center text-xs text-ink/45">Hover to scroll through the page</p>
        </Reveal>
        <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent">{p.category}</p>
          <h2 className="mt-2 text-[26px] font-semibold md:text-[32px]">{p.name}</h2>
          <p className="mt-4 text-[15px] leading-[1.85] text-ink/70">{p.desc}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/65">
                {t}
              </li>
            ))}
          </ul>
          {p.details && (
            <div className="mt-7 grid grid-cols-2 gap-3">
              {p.details.map((d) => (
                <div key={d.base} className="aspect-[4/3] overflow-hidden rounded-xl bg-ink/5">
                  <Photo base={d.base} alt={d.alt} sizes="(min-width: 1024px) 20vw, 50vw" className="h-full w-full object-cover object-top" />
                </div>
              ))}
            </div>
          )}
          {p.url && (
            <Btn to={p.url} className="mt-8">
              Visit Website
            </Btn>
          )}
        </Reveal>
      </Container>
    </section>
  )
}

export default function WorkPage() {
  return (
    <>
      <SEO path="/work" />
      <PageBanner
        image={photo('designer')}
        imageAlt="A designer reviewing a website on a large monitor"
        eyebrow="Portfolio"
        title="Our Work"
        intro="From neighbourhood restaurants to corporate trust brands: real client work, built with the same care whatever the size."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Work' }]}
      />

      {projects.map((p, i) => (
        <ProjectRow key={p.name} p={p} i={i} />
      ))}

      <section id="concepts" className="bg-ink py-20 text-white md:py-28">
        <Container>
          <Reveal>
            <SectionTitle
              center
              tone="dark"
              eyebrow="Concept sites"
              title={
                <>
                  What we’d <span className="text-accent-soft">build for you.</span>
                </>
              }
              intro="Self-initiated sites for fictional businesses: how we’d approach industries beyond our client list. Open one to explore it."
            />
          </Reveal>
          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-6">
            {concepts.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08}>
                <ProjectCard project={c} tone="dark" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
