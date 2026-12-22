import { Container, Kicker, Title, ArrowLink } from '../ui'
import Reveal from '../Reveal'
import GuideCard from '../GuideCard'
import { guideMeta } from '../../data/guideMeta'

// The guides people ask about most before buying a website.
const picks = ['website-cost-malaysia', 'google-business-profile-malaysia', 'landing-page-vs-website']

export default function HomeGuides() {
  const list = picks.map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)

  return (
    <section id="guides" className="bg-stone py-24 md:py-36">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Guides</Kicker>
            <Title className="mt-5 max-w-2xl">Straight answers before you spend.</Title>
          </div>
          <ArrowLink to="/guides" className="shrink-0">
            All guides
          </ArrowLink>
        </div>
        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
          {list.map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.06} className="h-full">
              <GuideCard guide={g} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
