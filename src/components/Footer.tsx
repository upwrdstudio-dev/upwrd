import { Link } from 'react-router-dom'
import Logo from './Logo'
import EnquiryForm from './EnquiryForm'
import { Container, Title } from './ui'
import { CONTACT, whatsappLink } from '../data/site'
import { servicePages } from '../data/servicePages'

const studioLinks = [
  { to: '/work', label: 'Work' },
  { to: '/design', label: 'Design' },
  { to: '/#pricing', label: 'Prices' },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
]

const social = [
  { href: CONTACT.instagramUrl, label: 'Instagram' },
  { href: CONTACT.facebookUrl, label: 'Facebook' },
  { href: CONTACT.googleProfileUrl, label: 'Google' },
]

const link = 'underline-offset-4 hover:underline'

function Contact() {
  return (
    <section id="enquire" className="bg-accent text-white">
      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <Title size="xl" className="max-w-[9em]">
            Tell us about your business
          </Title>
          <p className="mt-6 max-w-[30em] text-[18px] leading-relaxed">
            We’ll look at your website or Instagram and reply on WhatsApp within one working day with what we’d change. That part is
            free.
          </p>
          <p className="mt-10 text-[22px] font-medium leading-snug md:text-[26px]">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>
              {CONTACT.whatsappDisplay}
            </a>
            <br />
            <a href={`mailto:${CONTACT.email}`} className={link}>
              {CONTACT.email}
            </a>
          </p>
          <p className="mt-5 text-[17px]">English, Bahasa Malaysia, 中文, 粵語</p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-3">
          <EnquiryForm />
        </div>
      </Container>
    </section>
  )
}

export default function Footer() {
  return (
    <>
      <Contact />
      <footer id="contact" className="bg-ink text-white">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 text-[16px] md:grid-cols-12 md:gap-6 md:py-16">
          <div className="col-span-2 md:col-span-4">
            <Link to="/" aria-label="UPWRD Studio home" className="inline-block">
              <Logo className="w-[120px]" />
            </Link>
            <p className="mt-5 max-w-[20em] leading-relaxed text-white/75">A small web and graphic design studio in Kuala Lumpur.</p>
          </div>
          <nav aria-label="Pages" className="md:col-span-2">
            <ul className="space-y-1.5">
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
            <ul className="space-y-1.5">
              {servicePages.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className={link}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <ul className="space-y-1.5">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[14px] text-white/65 order-last col-span-2 md:col-span-12 md:pt-6">© {new Date().getFullYear()} UPWRD Studio</p>
        </Container>
      </footer>
    </>
  )
}
