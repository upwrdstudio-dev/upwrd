import { Link } from 'react-router-dom'
import Logo from './Logo'
import EnquiryForm from './EnquiryForm'
import WhatsAppIcon from './WhatsAppIcon'
import { Room } from './PageHeader'
import { Container, Title } from './ui'
import { Pic } from './Pic'
import { CONTACT, whatsappLink } from '../data/site'
import { servicePages } from '../data/servicePages'

const studioLinks = [
  { to: '/work', label: 'Work' },
  { to: '/work#concepts', label: 'Sample sites' },
  { to: '/design', label: 'Design' },
  { to: '/#pricing', label: 'Prices' },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
]

const social = [
  { href: CONTACT.instagramUrl, label: 'Instagram' },
  { href: CONTACT.facebookUrl, label: 'Facebook' },
  { href: CONTACT.linkedinUrl, label: 'LinkedIn' },
  { href: CONTACT.googleProfileUrl, label: 'Google' },
]

const link = 'text-white/65 transition-colors hover:text-white'

function Contact() {
  return (
    <section id="enquire" className="relative">
      <Container className="relative grid gap-12 pb-16 pt-24 md:pb-28 md:pt-40 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Title size="xl" className="max-w-[8em]">
            Tell us about your business
          </Title>
          <p className="mt-6 max-w-[27em] text-pretty text-white/75 md:text-[20px]">
            We’ll look at your website or Instagram and tell you what we’d change. It’s free, and we reply on WhatsApp within one working
            day.
          </p>
          <div className="mt-9 flex flex-col items-start gap-3 text-[20px] font-medium md:mt-12 md:text-[24px]">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 transition-colors hover:text-sky">
              <WhatsAppIcon className="h-6 w-6" />
              {CONTACT.whatsappDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-sky">
              {CONTACT.email}
            </a>
          </div>
          <p className="mt-5 text-white/60">English, Bahasa Malaysia, 中文, 粵語</p>
          <Link to="/about" className="group mt-9 inline-flex items-center gap-4 md:mt-12">
            <Pic id="ej-face" alt="" sizes="64px" className="h-16 w-16 rounded-full object-cover" />
            <span className="leading-snug">
              You’ll be talking to Ej,
              <br />
              <span className="text-white/60 transition-colors group-hover:text-white">who designs and builds the websites</span>
            </span>
          </Link>
        </div>
        <div className="rounded-card bg-white/[.07] p-6 ring-1 ring-inset ring-white/10 backdrop-blur-xl md:p-10">
          <EnquiryForm />
        </div>
      </Container>
    </section>
  )
}

export default function Footer() {
  return (
    <div className="relative isolate overflow-hidden bg-night text-white">
      <Room className="inset-0 -z-10" />
      <Contact />
      <footer id="contact" className="relative text-[16px] leading-snug">
        <Container>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 md:grid-cols-12 md:pt-16">
            <div className="col-span-2 md:col-span-4">
              <Link to="/" aria-label="UPWRD Studio home" className="inline-block">
                <Logo className="w-[132px]" />
              </Link>
              <p className="mt-5 max-w-[20em] text-white/60">Website design and development in Kuala Lumpur, for businesses across Malaysia.</p>
            </div>
            <nav aria-label="Pages" className="md:col-span-2">
              <ul className="space-y-3">
                {studioLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Services" className="order-last col-span-2 md:order-none md:col-span-4">
              <ul className="space-y-3">
                {servicePages.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className={link}>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="space-y-3 md:col-span-2">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="pb-10 pt-14 text-[15px] text-white/50 md:pt-20">© {new Date().getFullYear()} UPWRD Studio, Kuala Lumpur</p>
        </Container>
      </footer>
    </div>
  )
}
