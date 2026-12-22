import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { PicRow } from '../components/Pic'
import { Split, Btn, TextLink } from '../components/ui'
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
    sameAs: [CONTACT.instagramUrl, CONTACT.facebookUrl, CONTACT.googleProfileUrl],
  },
}

const prose = 'max-w-[30em] space-y-6 text-pretty text-[20px] leading-[1.55] tracking-[-0.01em] md:text-[24px] lg:pt-2'

export default function AboutPage() {
  return (
    <>
      <SEO path="/about" jsonLd={jsonLd} />
      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { label: 'About' }]}
        title="UPWRD is a small web design studio in Kuala Lumpur"
        intro="We started in 2025. We design and build websites, and the packaging, posters and social media posts that go with them, for businesses in KL, Selangor and the rest of Malaysia."
        pictures={
          <PicRow
            eager
            groups={[
              [
                { id: 'ecofoya-sofa', alt: 'Sofa promotion for Eco Foya' },
                { id: 'chihao-tall', alt: 'Chi Hao website on a phone', ratio: 0.5 },
                { id: 'ascobeaut-poster', alt: 'Product poster for Asco Beaut', ratio: 0.62 },
              ],
              [{ id: 'brick-menu', alt: 'Menu and live music sections on The Brick website' }],
            ]}
          />
        }
      />

      <div className="space-y-20 py-20 md:space-y-36 md:py-36">
        <Split title="Why we started">
          <div className={prose}>
            <p>
              Many small businesses here don’t have a website, or have one that’s slow, out of date and hard to change. Meanwhile their
              customers are looking them up on Google, Maps and Instagram every day.
            </p>
            <p>So we do a few things and keep them simple: a fixed price, a site that works properly on a phone, and a direct line to the person building it.</p>
          </div>
        </Split>

        <Split title="Working with us">
          <div className={prose}>
            <p>
              The studio is run by its founder. The person you talk to is the person who designs and builds your website, so there’s no
              account manager passing messages along.
            </p>
            <p>
              You get a fixed quote before anything starts. It’s half to begin and half when the site is finished, with three rounds of
              revisions included. Your domain is registered in your name, and the website is yours once it’s paid for.
            </p>
            <p>We work in English, Bahasa Malaysia, Mandarin and Cantonese, and can write your website in the ones your customers use.</p>
          </div>
        </Split>

        <Split title="What we build with">
          <div className={prose}>
            <p>
              Most business websites are WordPress. You can update it yourself, and move it to another host or another developer whenever
              you want.
            </p>
            <p>
              For landing pages and showcase sites we sometimes write the code ourselves, as we did for this website. Our guide on{' '}
              <TextLink to="/guides/wordpress-vs-wix-vs-custom">WordPress, Wix and custom sites</TextLink> explains when each one makes
              sense.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-4 text-[18px]">
              <Btn to={whatsappLink("Hi UPWRD! I'd like to chat about a website for my business.")}>WhatsApp us</Btn>
              <TextLink to="/work">See our work</TextLink>
            </div>
          </div>
        </Split>
      </div>
    </>
  )
}
