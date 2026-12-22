import { Link } from 'react-router-dom'
import Logo from './Logo'
import EnquiryForm from './EnquiryForm'
import { Container, Kicker, Title } from './ui'
import { CONTACT, whatsappLink } from '../data/site'
import { servicePages } from '../data/servicePages'

const studioLinks = [
  { to: '/work', label: 'Work' },
  { to: '/design', label: 'Design' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/guides', label: 'Guides' },
]

const social = [
  { href: CONTACT.instagramUrl, label: 'Instagram' },
  { href: CONTACT.facebookUrl, label: 'Facebook' },
  { href: CONTACT.googleProfileUrl, label: 'Google' },
]

function Contact() {
  return (
    <section id="enquire" className="bg-ink text-white">
      <Container className="grid gap-16 py-24 md:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Kicker tone="dark">Start a project</Kicker>
          <Title className="mt-6 text-white">Let’s talk about your website.</Title>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/60">
            Tell us a little about your business. We’ll look at your current website or Instagram and reply on WhatsApp within one
            working day, with honest suggestions and a fixed quote if you want one.
          </p>

          <dl className="mt-12 grid gap-x-8 gap-y-7 border-t border-white/10 pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[14px] text-white/45">WhatsApp</dt>
              <dd className="mt-1.5 text-[17px] font-medium">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/70">
                  {CONTACT.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[14px] text-white/45">Email</dt>
              <dd className="mt-1.5 text-[17px] font-medium">
                <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-white/70">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[14px] text-white/45">Studio</dt>
              <dd className="mt-1.5 text-[17px] font-medium">Kuala Lumpur, Malaysia</dd>
            </div>
            <div>
              <dt className="text-[14px] text-white/45">We speak</dt>
              <dd className="mt-1.5 text-[17px] font-medium">English · BM · 中文 · 粵語</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-6 md:p-10">
            <p className="font-display text-[22px] font-semibold tracking-[-0.02em]">Free website check</p>
            <p className="mb-8 mt-1.5 text-[15px] text-white/50">No obligation. We reply on WhatsApp within one working day.</p>
            <EnquiryForm />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function Footer() {
  return (
    <>
      <Contact />
      <footer id="contact" className="border-t border-white/10 bg-ink text-white">
        <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <Link to="/" aria-label="UPWRD Studio home" className="inline-block">
              <Logo className="w-[120px]" />
            </Link>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/50">
              A web design studio in Kuala Lumpur, building websites and design for small businesses across Malaysia.
            </p>
          </div>

          <nav aria-label="Studio" className="md:col-span-2">
            <p className="text-[14px] text-white/40">Studio</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {studioLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/75 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="md:col-span-4">
            <p className="text-[14px] text-white/40">Services</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {servicePages.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-white/75 transition-colors hover:text-white">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="text-[14px] text-white/40">Follow</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/75 transition-colors hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <Container>
          <div className="flex flex-col gap-2 border-t border-white/10 py-7 text-[13px] text-white/40 md:flex-row md:justify-between">
            <p>© {new Date().getFullYear()} UPWRD Studio. All rights reserved.</p>
            <p>Websites, online stores and design, made in Kuala Lumpur.</p>
          </div>
        </Container>
      </footer>
    </>
  )
}
