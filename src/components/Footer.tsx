import { Link } from 'react-router-dom'
import Logo from './Logo'
import EnquiryForm from './EnquiryForm'
import WhatsAppIcon from './WhatsAppIcon'
import { Container, Eyebrow, Photo, Btn } from './ui'
import { CONTACT, whatsappLink } from '../data/site'
import { servicePages } from '../data/servicePages'
import { photo } from '../lib/images'

const nextSteps = [
  { title: 'Send us your details', body: 'Use the form or WhatsApp. A link to your current website or Instagram helps.' },
  { title: 'We reply within 1 working day', body: 'With honest, practical suggestions for your business.' },
  { title: 'You get a fixed quote', body: 'Only if you want to go ahead. No obligation, no pressure.' },
]

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/#services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/design', label: 'Design' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
]

function SocialIcon({ name }: { name: 'instagram' | 'facebook' | 'google' }) {
  if (name === 'instagram')
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    )
  if (name === 'facebook')
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Zm-5.6-8a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9l3.3-2.5ZM12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z" />
    </svg>
  )
}

function EnquiryBand() {
  return (
    <section id="enquire" className="relative overflow-hidden bg-ink text-white">
      <Photo base={photo('coffee-bar')} alt="A small café counter, the kind of business UPWRD builds websites for" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
      <Container className="relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Eyebrow tone="dark">Free website check</Eyebrow>
          <h2 className="mt-4 text-balance text-[30px] font-semibold leading-[1.2] md:text-[40px]">
            Not sure where to <span className="text-accent-soft">start?</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-white/75">
            Tell us a little about your business. We’ll look at your current website or Instagram and reply on WhatsApp with
            honest, practical suggestions. No obligation.
          </p>
          <ol className="mt-8 space-y-5">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold">{i + 1}</span>
                <div>
                  <p className="font-medium">{s.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-white/65">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 text-lg font-medium transition-colors hover:text-[#25D366]"
          >
            <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
            {CONTACT.whatsappDisplay}
          </a>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <EnquiryForm />
        </div>
      </Container>
    </section>
  )
}

export default function Footer() {
  return (
    <>
      <EnquiryBand />
      <footer id="contact" className="bg-ink-900 text-white">
        <Container className="pt-16 md:pt-20">
          <div className="flex flex-col items-center text-center">
            <Link to="/" aria-label="UPWRD Studio home">
              <Logo className="w-[150px]" />
            </Link>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65">
              Clean, modern websites and design for small businesses in Kuala Lumpur and across Malaysia.
            </p>
            <nav aria-label="Footer" className="mt-7">
              <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-[13px] font-medium uppercase tracking-[0.08em]">
                {footerLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-white/80 transition-colors hover:text-accent-soft">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-14 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em]">Based in</p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">
                Kuala Lumpur, Malaysia
                <br />
                Serving the Klang Valley and businesses across Malaysia
              </p>
              <p className="mt-3 text-sm text-white/50">English · Bahasa Malaysia · Mandarin · Cantonese</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em]">Contact</p>
              <ul className="mt-4 space-y-2 text-[15px] text-white/65">
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    WhatsApp {CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-white">
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex gap-2.5">
                {(
                  [
                    ['instagram', CONTACT.instagramUrl, `Instagram ${CONTACT.instagram}`],
                    ['facebook', CONTACT.facebookUrl, 'Facebook'],
                    ['google', CONTACT.googleProfileUrl, 'Google profile'],
                  ] as const
                ).map(([name, href, label]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent"
                  >
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em]">Start a project</p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">
                Get a fixed quote before anything starts. 50% to begin, 50% on completion.
              </p>
              <Btn to="/#enquire" className="mt-5">
                Free Website Check
              </Btn>
            </div>
          </div>

          <nav aria-label="Services" className="mt-12 border-t border-white/10 pt-8">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/50">
              {servicePages.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition-colors hover:text-white">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2 border-t border-white/10 py-7 text-xs text-white/50 md:flex-row md:justify-between">
            <p>© {new Date().getFullYear()} UPWRD Studio. All rights reserved.</p>
            <p>Websites · Online stores · Design, made in Malaysia.</p>
          </div>
        </Container>
      </footer>
    </>
  )
}
