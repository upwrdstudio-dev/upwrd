import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { Pic } from '../components/Pic'
import { ArrowLink, Container, Btn, TextLink } from '../components/ui'
import { CONTACT, SITE_URL, whatsappLink } from '../data/site'

// Facts here also appear in llms.txt and the home page structured data, so
// keep them in sync.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${SITE_URL}/about`,
  mainEntity: {
    '@type': 'ProfessionalService',
    name: 'UPWRD Studio',
    url: SITE_URL,
    foundingDate: '2025',
    knowsLanguage: ['en', 'ms', 'zh', 'yue'],
    address: { '@type': 'PostalAddress', addressLocality: 'Kuala Lumpur', addressCountry: 'MY' },
    email: CONTACT.email,
    telephone: `+${CONTACT.whatsapp}`,
    sameAs: [CONTACT.instagramUrl, CONTACT.facebookUrl, CONTACT.linkedinUrl, CONTACT.googleProfileUrl],
  },
}

const h2 = 'display-sm pt-8 text-[26px] text-ink md:pt-12 md:text-[34px]'

export default function AboutPage() {
  return (
    <>
      <SEO path="/about" jsonLd={jsonLd} />
      <PageHeader
        title="UPWRD is a small web design studio in Kuala Lumpur"
        intro="We started in 2025. We make websites, packaging, posters and social media posts for businesses in KL, Selangor and the rest of Malaysia."
      />

      <Container className="grid gap-x-6 gap-y-14 pb-24 pt-14 md:pb-36 md:pt-24 lg:grid-cols-12">
        <div className="max-w-[36em] space-y-5 text-pretty text-ink/80 md:text-[20px] lg:col-span-6">
          <p>
            The studio is run by its founder. The person you message is the person who designs and builds your website, so nothing gets
            lost on the way.
          </p>
          <p>
            We started because so many small businesses here had no website, or had one that was slow and hard to change. Their customers
            were looking them up on Google and Instagram every day and not finding much.
          </p>
          <p>We work in English, Bahasa Malaysia, Mandarin and Cantonese, and can write your site in whichever ones your customers use.</p>

          <h2 className={h2}>Money and ownership</h2>
          <p>
            You get a fixed price before we start. You pay half to begin and half when the site is finished, and three rounds of changes
            are included. The domain is registered in your name, and the website is yours once it’s paid for. Everything is on the{' '}
            <TextLink to="/#pricing">price list</TextLink>.
          </p>

          <h2 className={h2}>What we build with</h2>
          <p>
            Mostly WordPress. You can update it yourself and move it to another host or another developer whenever you want. For landing
            pages we sometimes write the code ourselves, as we did for this website. If you’re deciding between them, we wrote a guide on{' '}
            <TextLink to="/guides/wordpress-vs-wix-vs-custom">WordPress, Wix and custom sites</TextLink>.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-5">
            <Btn to={whatsappLink("Hi UPWRD! I'd like to chat about a website for my business.")}>WhatsApp us</Btn>
            <ArrowLink to="/work">See our work</ArrowLink>
          </div>
        </div>
        <div className="space-y-3 md:space-y-5 lg:col-span-5 lg:col-start-8">
          <Pic id="brick-chef" className="block h-auto w-full rounded-[12px] md:rounded-[20px]" alt="The chef’s section on The Brick website" sizes="(min-width: 1024px) 40vw, 92vw" />
          <div className="grid grid-cols-2 items-start gap-3 md:gap-5">
            <Pic id="ascobeaut-poster" className="block h-auto w-full rounded-[12px] md:rounded-[20px]" alt="Product poster for Asco Beaut" sizes="(min-width: 1024px) 20vw, 46vw" />
            <Pic id="ecofoya-sofa" className="block h-auto w-full rounded-[12px] md:rounded-[20px]" alt="Sofa poster for Eco Foya" sizes="(min-width: 1024px) 20vw, 46vw" />
          </div>
        </div>
      </Container>
    </>
  )
}
