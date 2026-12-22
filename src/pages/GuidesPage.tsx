import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import GuideList from '../components/GuideList'
import { Container } from '../components/ui'
import { guideMeta } from '../data/guideMeta'

export default function GuidesPage() {
  return (
    <>
      <SEO path="/guides" />
      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Guides' }]}
        title="Guides for business owners"
        intro="What things cost, which platform to use, how Google Maps works, and when you don’t need a website at all."
      />
      <Container className="pb-20 md:pb-32">
        <GuideList guides={guideMeta} full as="h2" />
      </Container>
    </>
  )
}
