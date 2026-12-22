import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import Websites from '../components/home/Websites'
import Print from '../components/home/Print'
import Prices from '../components/home/Prices'
import Working from '../components/home/Working'
import Questions from '../components/home/Questions'
import { faqs } from '../data/faqs'
import { CONTACT, SITE_URL } from '../data/site'
import { servicePages } from '../data/servicePages'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // Tells Google the site's name, so brand searches show "UPWRD Studio".
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'UPWRD Studio',
      alternateName: ['UPWRD', 'Upwrd Studio', 'upwrdstudio.com'],
      url: `${SITE_URL}/`,
      publisher: { '@id': `${SITE_URL}/#studio` },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#studio`,
      name: 'UPWRD Studio',
      alternateName: 'UPWRD',
      description:
        'UPWRD Studio designs and builds websites, packaging, posters and social media posts for Malaysian businesses.',
      url: SITE_URL,
      logo: `${SITE_URL}/brand/upwrd-app-icon.png`,
      image: `${SITE_URL}/og/upwrd.jpg`,
      email: CONTACT.email,
      telephone: `+${CONTACT.whatsapp}`,
      priceRange: 'RM 150 – RM 6,500+',
      foundingDate: '2025',
      knowsLanguage: ['en', 'ms', 'zh', 'yue'],
      // Service-area business: city only, no street address.
      address: { '@type': 'PostalAddress', addressLocality: 'Kuala Lumpur', addressCountry: 'MY' },
      areaServed: [
        { '@type': 'City', name: 'Kuala Lumpur' },
        { '@type': 'State', name: 'Selangor' },
        { '@type': 'Country', name: 'Malaysia' },
      ],
      sameAs: [CONTACT.instagramUrl, CONTACT.facebookUrl, CONTACT.googleProfileUrl],
      makesOffer: servicePages.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.label, url: `${SITE_URL}/services/${s.slug}` },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <SEO path="/" jsonLd={jsonLd} />
      {/* One wrapper, so the hero stays behind while the panels slide over it. */}
      <div>
        <Hero />
        <Websites />
      </div>
      <Print />
      <Prices />
      <Working />
      <Questions />
    </>
  )
}
