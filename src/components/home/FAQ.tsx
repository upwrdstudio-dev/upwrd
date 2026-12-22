import { Container, Kicker, Title, ArrowLink } from '../ui'
import Accordion from '../Accordion'
import { whatsappLink } from '../../data/site'

export const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'A landing page is RM 1,500, a 5–8 page business website starts from RM 3,800, and online stores start from RM 6,500. You get a fixed quote before we begin — no hourly billing and no surprise invoices.',
  },
  {
    q: 'How does payment work?',
    a: '50% to start the project and the remaining 50% on completion, before your website goes live.',
  },
  {
    q: 'Do I own my website and domain?',
    a: 'Yes. Your domain is registered in your name, and once the project is fully paid the website is 100% yours — including all the files and access.',
  },
  {
    q: 'Are there any yearly or monthly costs?',
    a: 'Only hosting and your domain. If you already have hosting, we can use it. Otherwise our Care Plan (RM 150/month) covers hosting, SSL, backups, updates and small edits. Domains usually cost around RM 50–150 a year.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Three rounds of revisions are included, so you can fine-tune the design and content before launch.',
  },
  {
    q: 'What do I need to prepare?',
    a: 'Just your logo, business details and any photos you already have. We handle the copywriting, structure and design — and we’ll tell you exactly what’s missing, if anything.',
  },
  {
    q: 'How long does a project take?',
    a: 'A landing page usually takes about a week, a business website 3–4 weeks, and an online store 6–8 weeks — depending on how quickly content and feedback come in.',
  },
  {
    q: 'Can I update the website myself?',
    a: 'Yes. We build on a system that’s easy to edit and walk you through it at handover. If you’d rather not touch it, the Care Plan includes small edits every month.',
  },
  {
    q: 'What makes UPWRD different?',
    a: 'Your website and your design are planned together, so your brand looks the same everywhere customers find you — online and on social media. And you work directly with the person designing and building it, not an account manager.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="border-t border-ink/10 py-24 md:py-36">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Kicker>FAQ</Kicker>
            <Title className="mt-5">Questions, answered.</Title>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-ink/60">
              What business owners ask us most. Something else on your mind? Ask us directly.
            </p>
            <ArrowLink to={whatsappLink('Hi UPWRD! I have a question about a website for my business.')} className="mt-7">
              Ask on WhatsApp
            </ArrowLink>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion items={faqs} />
        </div>
      </Container>
    </section>
  )
}
