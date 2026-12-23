import { Link } from 'react-router-dom'
import Logo from './Logo'
import EnquiryForm from './EnquiryForm'
import { Wall } from './PageHeader'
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
    <section id="enquire" className="relative">
      <Wall />
      <Container className="relative grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-24 xl:gap-36">
        <div>
          <Title size="xl" className="max-w-[9em]">
            Tell us about your business
          </Title>
          <p className="mt-5 max-w-[28em] text-pretty md:text-[21px]">
            We’ll look at your website or Instagram and tell you what we’d change. It’s free, and we reply on WhatsApp within one working
            day.
          </p>
          <p className="mt-8 text-[23px] leading-[1.5] md:mt-10 md:text-[26px]">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>
              {CONTACT.whatsappDisplay}
            </a>
            <br />
            <a href={`mailto:${CONTACT.email}`} className={link}>
              {CONTACT.email}
            </a>
          </p>
          <p className="mt-3">English, Bahasa Malaysia, 中文, 粵語</p>
        </div>
        <div className="lg:pt-3">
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
      <footer id="contact" className="overflow-hidden bg-ink text-white">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 text-[18px] leading-snug md:grid-cols-12 md:pt-20">
          <div className="col-span-2 md:col-span-4">
            <Link to="/" aria-label="UPWRD Studio home" className="inline-block">
              <Logo className="w-[132px]" />
            </Link>
          </div>
          <nav aria-label="Pages" className="md:col-span-2">
            <ul className="space-y-2">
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
            <ul className="space-y-2">
              {servicePages.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className={link}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-2 md:col-span-2">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
        <Container className="pb-10 pt-12 md:pt-16">
          <p className="text-[17px] text-white/70">© {new Date().getFullYear()} UPWRD Studio, Kuala Lumpur</p>
        </Container>
      </footer>
    </>
  )
}
