import { Container, Kicker, Title, ArrowLink } from '../ui'
import { ProjectTile } from '../Mockups'
import Reveal from '../Reveal'
import { projects } from '../../data/projects'
import { concepts } from '../../data/concepts'

const find = (name: string) => projects.find((p) => p.name === name)!

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-36">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Selected work</Kicker>
            <Title className="mt-5 max-w-3xl">Real websites for real businesses.</Title>
          </div>
          <ArrowLink to="/work" className="shrink-0">
            All projects
          </ArrowLink>
        </div>

        <div className="mt-14 grid gap-x-5 gap-y-14 md:mt-20 md:grid-cols-2 md:gap-y-20">
          <Reveal className="md:col-span-2">
            <ProjectTile project={find('Justwine')} layout="wide" panelWidth="92vw" />
          </Reveal>
          <Reveal>
            <ProjectTile project={find('Chi Hao (吃好)')} panelWidth="(min-width: 768px) 46vw, 92vw" />
          </Reveal>
          <Reveal delay={0.08}>
            <ProjectTile project={find('Virtue Trustee Berhad')} panelWidth="(min-width: 768px) 46vw, 92vw" />
          </Reveal>
          <Reveal className="md:col-span-2">
            <ProjectTile project={find('Crazy Crabs')} layout="wide" panelWidth="92vw" />
          </Reveal>
        </div>

        <div className="mt-24 border-t border-ink/10 pt-10 md:mt-32">
          <div className="grid gap-6 md:grid-cols-12">
            <h3 className="font-display text-[24px] font-semibold tracking-[-0.025em] md:col-span-5 md:text-[30px]">Concept sites</h3>
            <p className="text-[16px] leading-relaxed text-ink/60 md:col-span-6 md:col-start-7">
              Self-initiated sites for fictional businesses: how we’d design for a bakery, a spa and an accounting firm. Open one and
              click around.
            </p>
          </div>
          <div className="mt-10 grid gap-x-5 gap-y-12 md:grid-cols-3">
            {concepts.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06}>
                <ProjectTile project={c} layout="browser" panelWidth="(min-width: 768px) 30vw, 92vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
