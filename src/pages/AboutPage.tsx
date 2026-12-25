import SEO from '../components/SEO'
import { Room } from '../components/PageHeader'
import { Pic } from '../components/Pic'
import { ArrowLink, Container, Btn, TextLink, Title } from '../components/ui'
import { CONTACT, FOUNDER, SITE_URL, whatsappLink } from '../data/site'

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
    founder: { ...FOUNDER, image: `${SITE_URL}/images/work/ej-lake-854.webp` },
    knowsLanguage: ['en', 'ms', 'zh', 'yue'],
    address: { '@type': 'PostalAddress', addressLocality: 'Kuala Lumpur', addressCountry: 'MY' },
    email: CONTACT.email,
    telephone: `+${CONTACT.whatsapp}`,
    sameAs: [CONTACT.instagramUrl, CONTACT.facebookUrl, CONTACT.linkedinUrl, CONTACT.googleProfileUrl],
  },
}

const h2 = 'display-sm pt-8 text-[26px] text-ink md:pt-12 md:text-[34px]'
const photo = 'block h-auto w-full rounded-[16px] md:rounded-[24px]'

export default function AboutPage() {
  return (
    <>
      <SEO path="/about" jsonLd={jsonLd} />

      {/* The photo starts in the dark room and hangs over its bottom edge. */}
      <div className="relative text-white">
        <Room lazy={false} className="inset-x-0 bottom-[45vw] top-0 lg:bottom-28" />
        <Container className="relative grid gap-x-14 gap-y-12 pt-[124px] md:pt-[180px] lg:grid-cols-[1.5fr_1fr]">
          <div className="lg:self-center lg:pb-40">
            <Title as="h1" size="xl">
              Hi, I’m Ej. UPWRD is my web design studio in Kuala Lumpur
            </Title>
            <p className="mt-5 max-w-[32em] text-pretty text-white/75 md:mt-7 md:text-[20px]">
              I started it in 2025. When you message us you’re talking to me, and I’m the one who designs and builds your website.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Btn to={whatsappLink("Hi Ej! I'd like to chat about a website for my business.")}>WhatsApp me</Btn>
              <ArrowLink to="/work">See our work</ArrowLink>
            </div>
          </div>
          <Pic
            id="ej-lake"
            eager
            alt="Ej in a black beanie and a pale jacket, standing by a lake with mountains behind"
            sizes="(min-width: 1360px) 480px, (min-width: 1024px) 36vw, 92vw"
            className={photo}
          />
        </Container>
      </div>

      <Container className="grid gap-x-14 gap-y-14 pb-24 pt-14 md:pb-36 md:pt-24 lg:grid-cols-[1.5fr_1fr]">
        <div className="max-w-[36em] space-y-5 text-pretty text-ink/80 md:text-[20px]">
          <h2 className={`${h2} !pt-0`}>Why I started</h2>
          <p>
            So many small businesses here had no website, or had one that was slow and out of date. Their customers were looking them up
            on Google and Instagram every day and not finding much.
          </p>
          <p>
            Besides websites, we make packaging, posters and social media posts for businesses in KL, Selangor and the rest of Malaysia. You
            can talk to us in English, Bahasa Malaysia, Mandarin or Cantonese, and we can write your site in whichever ones your customers
            use.
          </p>

          <h2 className={h2}>Money and ownership</h2>
          <p>
            You get a fixed price before we start. You pay half to begin and half when the site is finished, and three rounds of changes
            are included. The domain is registered in your name, and the website is yours once it’s paid for. Everything is on the{' '}
            <TextLink to="/#pricing">price list</TextLink>.
          </p>

          <h2 className={h2}>What we build with</h2>
          <p>
            React and Tailwind CSS, for landing pages and business websites, including this one. I code them from scratch, so they open fast
            and there are no plugins to update. When something needs changing, send it on WhatsApp. Online stores are different: I build
            those on WordPress, so you can manage the products and orders yourself. If you’re comparing, there’s a guide on{' '}
            <TextLink to="/guides/wordpress-vs-wix-vs-custom">WordPress, Wix and custom sites</TextLink>.
          </p>
        </div>
        <Pic
          id="ej-dog"
          alt="Ej sitting on a stone step next to a big white dog"
          sizes="(min-width: 1360px) 480px, (min-width: 1024px) 36vw, 92vw"
          className={`${photo} lg:sticky lg:top-28 lg:self-start`}
        />
      </Container>
    </>
  )
}
