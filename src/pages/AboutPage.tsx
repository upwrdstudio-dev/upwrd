import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageBanner from '../components/PageBanner'
import Reveal from '../components/Reveal'
import { Container, Eyebrow, Btn, Photo, SectionTitle } from '../components/ui'
import { CONTACT, SITE_URL, whatsappLink } from '../data/site'
import { photo } from '../lib/images'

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
    body: 'UPWRD is founder-led. The person you talk to is the person who designs and builds your website — no account managers, no messages lost in between.',
  },
  {
    title: 'Clear, fixed prices',
    body: 'You get a fixed quote before anything starts: 50% to begin, 50% on completion, three rounds of revisions included.',
  },
  {
    title: 'Built to be found',
    body: 'Every site is fast, mobile-first and set up for Google from day one — because a beautiful website nobody finds doesn’t help your business.',
  },
  {
    title: 'You own everything',
    body: 'Your domain is registered in your name and the website is fully yours once paid. No lock-in, ever.',
  },
]

const howWeBuild = [
  {
    title: 'WordPress',
    body: 'For most business websites — easy for you to update yourself, and you can move it to any host or developer, any time.',
    image: photo('laptop-site'),
    alt: 'A business website open on a laptop',
  },
  {
    title: 'Custom code',
    body: 'For landing pages and showcase sites where design and speed matter most — like this website and our concept sites.',
    image: photo('tablet-wireframe'),
    alt: 'Sketching a page layout on a tablet',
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

export default function AboutPage() {
  return (
    <>
      <SEO path="/about" jsonLd={jsonLd} />
      <PageBanner
        image={photo('team-table')}
        imageAlt="People working together on laptops around a table"
        eyebrow="About UPWRD"
        title="About Us"
        intro="UPWRD Studio is a founder-led web design studio in Kuala Lumpur. We design and build websites, and the brand and social media design around them, for small businesses that want to look professional, get found online and win more customers."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'About' }]}
      />

      <section className="bg-white py-20 md:py-28">
        <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative pb-12 pr-10 sm:pr-16">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <Photo base={photo('workspace')} alt="A tidy designer’s desk with a laptop and monitor" className="h-full w-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-2xl border-[6px] border-white shadow-xl">
              <div className="aspect-square">
                <Photo base={photo('wireframe')} alt="Sketching a website layout on paper" sizes="(min-width: 1024px) 25vw, 50vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-4 text-[28px] font-semibold leading-[1.25] md:text-[38px]">
              Small studio, <span className="text-accent">big care.</span>
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-ink/70">
              <p>
                UPWRD started in 2025 with a simple observation: most small businesses in Malaysia either don’t have a website, or
                have one that’s slow, outdated and hard to change. Meanwhile, their customers are searching for them on Google,
                Maps and Instagram every day.
              </p>
              <p>
                So we keep things simple. A clear fixed price, a website that looks great on a phone, works fast, and is set up to
                be found — and a direct line to the person actually building it.
              </p>
              <p>
                We work in English, Bahasa Malaysia, Mandarin and Cantonese, so we can talk with you — and write for your
                customers — in the languages your business uses.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to={whatsappLink("Hi UPWRD! I'd like to chat about a website for my business.")}>Chat on WhatsApp</Btn>
              <Btn to="/work" variant="outline">
                See Our Work
              </Btn>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-sand">
        <Container>
          <dl className="grid grid-cols-2 divide-ink/10 py-12 md:grid-cols-4 md:divide-x">
            {facts.map(([k, v]) => (
              <div key={k} className="px-2 py-4 text-center md:px-6">
                <dt className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent">{k}</dt>
                <dd className="mt-2 text-base font-semibold md:text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionTitle eyebrow="How we work" title={<>What you can <span className="text-accent">expect</span></>} />
              <div className="mt-8 hidden aspect-[4/5] overflow-hidden rounded-2xl lg:block">
                <Photo base={photo('team-cafe')} alt="A relaxed working session over laptops in a café" sizes="40vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="flex gap-6 border-b border-ink/10 py-8 first:pt-0">
                  <span className="num-outline w-[64px] shrink-0 text-[44px] font-medium leading-none" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.8] text-ink/65">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-white md:py-28">
        <Container>
          <Reveal>
            <SectionTitle
              center
              tone="dark"
              eyebrow="How we build"
              title={
                <>
                  The right tool <span className="text-accent-soft">for the job</span>
                </>
              }
              intro={
                <>
                  Not sure which you need? Read our{' '}
                  <Link to="/guides/wordpress-vs-wix-vs-custom" className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                    WordPress vs Wix vs custom guide
                  </Link>
                  .
                </>
              }
            />
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {howWeBuild.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.08}>
                <div className="overflow-hidden rounded-2xl bg-ink-800">
                  <div className="aspect-[16/10] overflow-hidden">
                    <Photo base={h.image} alt={h.alt} sizes="(min-width: 768px) 40vw, 100vw" className="h-full w-full object-cover" />
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-semibold">{h.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.8] text-white/70">{h.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
