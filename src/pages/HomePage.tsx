import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import Services from '../components/home/Services'
import Print from '../components/home/Print'
import Built from '../components/home/Built'
import Process from '../components/home/Process'
import Questions from '../components/home/Questions'
import { faqs } from '../data/faqs'
import { CONTACT, FOUNDER, SITE_URL } from '../data/site'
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
      priceRange: 'RM 150 – RM 4,000+',
      foundingDate: '2025',
      founder: FOUNDER,
      knowsLanguage: ['en', 'ms', 'zh', 'yue'],
      // Service-area business: city only, no street address.
      address: { '@type': 'PostalAddress', addressLocality: 'Kuala Lumpur', addressCountry: 'MY' },
      areaServed: [
        { '@type': 'City', name: 'Kuala Lumpur' },
        { '@type': 'State', name: 'Selangor' },
        { '@type': 'Country', name: 'Malaysia' },
      ],
      sameAs: [CONTACT.instagramUrl, CONTACT.facebookUrl, CONTACT.linkedinUrl, CONTACT.googleProfileUrl],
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
      <Hero />
      <Services />
      <Print />
      <Built />
      <Process />
      <Questions />
    </>
  )
}
