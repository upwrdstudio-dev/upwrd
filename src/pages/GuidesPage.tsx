import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import GuideTiles from '../components/GuideTiles'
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
      <Container className="py-5 pb-20 md:py-10 md:pb-36">
        <GuideTiles guides={guideMeta} as="h2" lead />
      </Container>
    </>
  )
}
