import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import GuideCard from '../components/GuideCard'
import Reveal from '../components/Reveal'
import { Container } from '../components/ui'
import { guideMeta as guides } from '../data/guideMeta'

export default function GuidesPage() {
  return (
    <>
      <SEO path="/guides" />
      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Guides' }]}
        title="Guides for business owners."
        intro="Straight answers to the questions small business owners ask us most: costs, platforms, Google Maps, domains and whether you need a website at all."
      />

      <section className="pb-24 md:pb-36">
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <Reveal key={g.slug} delay={(i % 3) * 0.05} className="h-full">
                <GuideCard guide={g} as="h2" tone="stone" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
