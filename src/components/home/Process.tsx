import { Btn, Container, Title } from '../ui'
import { Room } from '../PageHeader'
import { useThrough } from '../../lib/useThrough'
import { whatsappLink } from '../../data/site'

const steps = [
  ['You message us', 'Send your website or your Instagram on WhatsApp. We’ll tell you what we’d change. That part is free.'],
  ['We agree one price', 'You get a list of what’s included and one price for all of it. You pay half to begin.'],
  ['We write and design it', 'We plan the pages and write the text, in English, Malay, Mandarin or Cantonese. You send your logo and photos.'],
  ['You tell us what to fix', 'Three rounds of changes are included, on WhatsApp, with the person who is building it.'],
  ['It goes live', 'About a week for a landing page, 3 to 4 weeks for a business website. After that we can look after it for you, small changes included.'],
]

// Each step lights up as it reaches the middle of the window.
export default function Process() {
  const ref = useThrough<HTMLOListElement>((el) => {
    const middle = window.innerHeight * 0.72
    for (const li of el.children as HTMLCollectionOf<HTMLElement>) {
      const { top } = li.getBoundingClientRect()
      li.style.opacity = String(Math.min(1, Math.max(0.14, 1 - (top - middle) / (window.innerHeight * 0.2))))
    }
  })

  return (
    <section className="relative isolate mt-24 bg-night py-24 text-white md:mt-40 md:py-40">
      <Room className="inset-0 -z-10" />
      <Container className="grid gap-x-10 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Title className="max-w-[9em]">You talk to the person who builds it</Title>
          <Btn to={whatsappLink()} className="mt-7 md:mt-10">
            WhatsApp us
          </Btn>
        </div>
        <ol ref={ref} className="space-y-11 md:space-y-16 lg:pb-10">
          {steps.map(([title, body]) => (
            <li key={title}>
              <h3 className="display text-[clamp(29px,8vw,38px)] lg:text-[clamp(38px,3.5vw,58px)]">{title}</h3>
              <p className="mt-3 max-w-[32em] text-pretty text-white/75 md:mt-4 md:text-[20px]">{body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
