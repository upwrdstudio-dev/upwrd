import { Container, SectionTitle, Btn } from '../ui'
import Reveal from '../Reveal'
import GuideCard from '../GuideCard'
import { guideMeta } from '../../data/guideMeta'

// The guides people ask about most before buying a website.
const picks = ['website-cost-malaysia', 'google-business-profile-malaysia', 'landing-page-vs-website']

export default function HomeGuides() {
  const list = picks.map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)

  return (
    <section id="guides" className="bg-white py-20 md:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionTitle
              eyebrow="Guides"
              title={
                <>
                  Straight answers, <span className="text-accent">before you spend.</span>
                </>
              }
            />
          </Reveal>
          <Btn to="/guides" variant="outline" className="w-fit shrink-0">
            All Guides
          </Btn>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {list.map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.08} className="h-full">
              <GuideCard guide={g} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
