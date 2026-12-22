import { Link } from 'react-router-dom'
import { Container, SectionTitle, Photo, Btn } from '../ui'
import Reveal from '../Reveal'
import { projects, type Project } from '../../data/projects'
import { concepts } from '../../data/concepts'

function WorkRow({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <div className="grid items-stretch md:grid-cols-2">
      <div className={`relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[400px] ${flip ? 'md:order-2' : ''}`}>
        <Photo base={p.cover} alt={`${p.name} website, designed by UPWRD`} className="absolute inset-0 h-full w-full object-cover object-top" />
      </div>
      <div className={`flex flex-col justify-center px-6 py-12 md:px-12 lg:px-16 ${flip ? 'md:order-1 md:items-end md:text-right' : ''}`}>
        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent-soft">{p.category}</p>
        <h3 className="mt-3 text-2xl font-semibold md:text-[30px]">{p.name}</h3>
        <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-white/70">{p.desc}</p>
        <ul className={`mt-5 flex flex-wrap gap-2 ${flip ? 'md:justify-end' : ''}`}>
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-7">
          {p.url ? (
            <Btn to={p.url}>Visit Website</Btn>
          ) : (
            <Btn to="/work" variant="outline-light">
              View Project
            </Btn>
          )}
        </div>
      </div>
    </div>
  )
}

// Client work as alternating photo/text rows, then the concept sites as
// photo cards. Everything links out to the live site or concept.
export default function Work() {
  return (
    <section id="work" className="bg-ink pt-20 text-white md:pt-28">
      <Container>
        <Reveal>
          <SectionTitle
            center
            tone="dark"
            eyebrow="Selected work"
            title={
              <>
                Websites that <span className="text-accent-soft">earn their keep.</span>
              </>
            }
            intro="Real client websites, live today, for restaurants, hospitality and corporate brands in Kuala Lumpur."
          />
        </Reveal>
      </Container>

      <div className="mx-auto mt-14 max-w-[1440px]">
        {projects.map((p, i) => (
          <Reveal key={p.name} y={30}>
            <WorkRow p={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <Container className="py-20 md:py-24">
        <Reveal>
          <SectionTitle
            center
            tone="dark"
            eyebrow="Concept sites"
            title="What we’d build for your industry"
            intro="Self-initiated sites for fictional businesses. Open one to explore it."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {concepts.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <Link to={c.url!} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl md:aspect-[3/4]">
                <Photo base={c.cover} alt="" sizes="(min-width: 768px) 33vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent-soft">{c.category.replace('Concept · ', '')}</p>
                  <h3 className="mt-1 text-xl font-semibold">{c.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{c.desc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Btn to="/work" variant="white">
            View All Projects
          </Btn>
        </div>
      </Container>
    </section>
  )
}
