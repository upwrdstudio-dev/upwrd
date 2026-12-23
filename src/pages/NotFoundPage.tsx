import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { TextLink } from '../components/ui'

export default function NotFoundPage() {
  return (
    <div className="min-h-[60svh] bg-night">
      <SEO
        path="/404"
        fallback={{ title: 'Page not found | UPWRD Studio', description: "This page doesn't exist or has moved.", image: '/og/upwrd.jpg', noindex: true }}
      />
      <PageHeader title="We can’t find that page" intro="The link may be old, or the address may have a typo.">
        <TextLink to="/">Home</TextLink>
        <TextLink to="/work">Work</TextLink>
        <TextLink to="/#pricing">Prices</TextLink>
        <TextLink to="/guides">Guides</TextLink>
      </PageHeader>
    </div>
  )
}
