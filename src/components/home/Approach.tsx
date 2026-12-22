import { Container, Kicker, Title, ArrowLink } from '../ui'
import Reveal from '../Reveal'

const points = [
  { title: 'A fixed price, agreed first', body: '50% to start and 50% on completion, with three rounds of revisions included. No hourly billing.' },
  { title: 'You own everything', body: 'Your domain is registered in your name, and the website is fully yours once it’s paid. No lock-in.' },
  { title: 'Built to be found', body: 'Fast, mobile-first and set up for Google and Google Maps from the day it goes live.' },
  { title: 'In your language', body: 'We work in English, Bahasa Malaysia, Mandarin and Cantonese, and write for your customers in theirs.' },
]

const steps = [
  { title: 'Free check', body: 'Send us your website or Instagram. We reply with honest, practical suggestions.' },
  { title: 'Fixed quote', body: 'A clear scope and price, agreed before anything starts.' },
  { title: 'Design & build', body: 'We design, write and build, then refine it with you.' },
  { title: 'Launch & care', body: 'We launch, connect Google, and look after it if you want us to.' },
]

export default function Approach() {
  return (
    <section className="bg-stone py-24 md:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Kicker>How we work</Kicker>
            <Title className="mt-5">A small studio, so you work with the designer.</Title>
            <p className="mt-6 max-w-md text-pretty text-[17px] leading-relaxed text-ink/60">
              No account managers and no messages lost in between. The person you talk to on WhatsApp is the person designing and
              building your website.
            </p>
            <ArrowLink to="/about" className="mt-8">
              About the studio
            </ArrowLink>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.06}>
                <div className="border-t border-ink/15 pt-5">
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-ink/60">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <ol className="mt-20 grid gap-3 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.05} className="flex h-full flex-col rounded-[18px] bg-white p-6 md:p-7">
                <span className="text-[14px] text-ink/45">Step {i + 1}</span>
                <h3 className="mt-8 font-display text-[22px] font-semibold tracking-[-0.025em] md:mt-12">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
