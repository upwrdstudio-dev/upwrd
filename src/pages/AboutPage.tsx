import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { Showcase } from '../components/Mockups'
import { Container, Kicker, Title, Btn } from '../components/ui'
import { CONTACT, SITE_URL, whatsappLink } from '../data/site'
import { projects } from '../data/projects'
import { concepts } from '../data/concepts'
import { designItems } from '../data/designItems'
import { thumb } from '../lib/images'

// Facts here also appear in llms.txt and the home page structured data —
// keep them in sync.
const facts = [
  ['Based in', 'Kuala Lumpur, Malaysia'],
  ['Building websites since', '2025'],
  ['Languages', 'EN · BM · 中文 · 粵語'],
  ['Serving', 'KL, Selangor & all of Malaysia'],
]

const principles = [
  {
    title: 'You work with the maker',
    body: 'UPWRD is founder-led. The person you talk to is the person who designs and builds your website: no account managers, no messages lost in between.',
  },
  {
    title: 'Clear, fixed prices',
    body: 'You get a fixed quote before anything starts: 50% to begin, 50% on completion, three rounds of revisions included.',
  },
  {
    title: 'Built to be found',
    body: 'Every site is fast, mobile-first and set up for Google from day one, because a beautiful website nobody finds doesn’t help your business.',
  },
  {
    title: 'You own everything',
    body: 'Your domain is registered in your name and the website is fully yours once paid. No lock-in, ever.',
  },
]

const howWeBuild = [
  {
    title: 'WordPress',
    body: 'For most business websites: easy for you to update yourself, and you can move it to any host or developer, any time.',
  },
  {
    title: 'Custom code',
    body: 'For landing pages and showcase sites where design and speed matter most, like this website and our concept sites.',
  },
]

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

const design = (name: string) => designItems.find((d) => d.image.includes(`/${name}.`))!

export default function AboutPage() {
  const virtue = projects.find((p) => p.name === 'Virtue Trustee Berhad')!
  const ondeh = concepts.find((c) => c.name === 'Ondeh Bakehouse')!
  const posters = [design('pigking-boxes'), design('ecofoya-sofa')]

  return (
    <>
      <SEO path="/about" jsonLd={jsonLd} />
      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { label: 'About' }]}
        title="A small studio with a simple idea."
        intro="UPWRD Studio is a founder-led web design studio in Kuala Lumpur. We design and build websites, and the brand and social media design around them, for small businesses that want to look professional, get found online and win more customers."
      />

      <Container>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <Showcase project={virtue} layout="phone" panelWidth="(min-width: 768px) 23vw, 46vw" eager />
          <div className="aspect-[4/5] overflow-hidden rounded-[18px] bg-stone md:rounded-[22px]">
            <img src={thumb(posters[0].image, 720)} alt={`${posters[0].title}, packaging design by UPWRD`} className="h-full w-full object-cover object-top" />
          </div>
          <Showcase project={ondeh} layout="phone" panelWidth="(min-width: 768px) 23vw, 46vw" eager />
          <div className="aspect-[4/5] overflow-hidden rounded-[18px] bg-stone md:rounded-[22px]">
            <img src={thumb(posters[1].image, 720)} alt={`${posters[1].title}, ${posters[1].category.toLowerCase()} design by UPWRD`} className="h-full w-full object-cover object-top" />
          </div>
        </div>
      </Container>

      <section className="py-24 md:py-36">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Kicker>Our story</Kicker>
            <Title className="mt-5">Small studio, big care.</Title>
          </div>
          <div className="space-y-6 text-pretty text-[17px] leading-relaxed text-ink/65 md:text-[18px] lg:col-span-6 lg:col-start-7">
            <p>
              UPWRD started in 2025 with a simple observation: most small businesses in Malaysia either don’t have a website, or have
              one that’s slow, outdated and hard to change. Meanwhile, their customers are searching for them on Google, Maps and
              Instagram every day.
            </p>
            <p>
              So we keep things simple. A clear fixed price, a website that looks great on a phone, works fast and is set up to be
              found, and a direct line to the person actually building it.
            </p>
            <p>
              We work in English, Bahasa Malaysia, Mandarin and Cantonese, so we can talk with you, and write for your customers, in
              the languages your business uses.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <Btn to={whatsappLink("Hi UPWRD! I'd like to chat about a website for my business.")}>Chat on WhatsApp</Btn>
              <Btn to="/work" variant="outline">
                See our work
              </Btn>
            </div>
          </div>
        </Container>

        <Container>
          <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/10 pt-8 md:mt-28 md:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[14px] text-ink/45">{k}</dt>
                <dd className="mt-1.5 text-[17px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-stone py-24 md:py-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Kicker>How we work</Kicker>
            <Title className="mt-5">What you can expect.</Title>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.06}>
                <div className="border-t border-ink/15 pt-5">
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-ink/60">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Kicker>How we build</Kicker>
            <Title className="mt-5">The right tool for the job.</Title>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/60">
              Not sure which you need? Read our{' '}
              <Link to="/guides/wordpress-vs-wix-vs-custom" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                WordPress vs Wix vs custom guide
              </Link>
              .
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {howWeBuild.map((h) => (
              <div key={h.title} className="flex min-h-[240px] flex-col justify-end rounded-[22px] bg-stone p-7 md:p-8">
                <h3 className="font-display text-[26px] font-semibold tracking-[-0.03em]">{h.title}</h3>
                <p className="mt-2.5 text-[16px] leading-relaxed text-ink/60">{h.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
