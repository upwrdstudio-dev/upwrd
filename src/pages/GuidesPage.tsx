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
        title="Guides for business owners"
        intro="What websites cost, which system to use, how to get on Google Maps, and when you don’t need a website at all."
      />
      <Container className="pb-20 pt-14 md:pb-36 md:pt-24">
        <GuideList guides={guideMeta} full as="h2" />
      </Container>
    </>
  )
}
