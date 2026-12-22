import SEO from '../components/SEO'
import PageBanner from '../components/PageBanner'
import GuideCard from '../components/GuideCard'
import Reveal from '../components/Reveal'
import { Container } from '../components/ui'
import { guideMeta as guides } from '../data/guideMeta'
import { photo } from '../lib/images'

export default function GuidesPage() {
  return (
    <>
      <SEO path="/guides" />
      <PageBanner
        image={photo('notebook')}
        imageAlt="Writing a checklist in a notebook"
        eyebrow="Guides"
        title="Guides for Business Owners"
        intro="Straight answers to the questions small business owners ask us most: costs, platforms, Google Maps, domains and whether you need a website at all."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Guides' }]}
      />

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <Reveal key={g.slug} delay={(i % 3) * 0.06} className="h-full">
                <GuideCard guide={g} as="h2" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
