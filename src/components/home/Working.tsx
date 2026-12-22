import { Btn, Container, Title } from '../ui'

const steps = [
  {
    title: 'Send us a message',
    body: 'Your website or Instagram is enough. We look at it and tell you what we’d change, for free. If you want to go ahead, you get a price and a list of what’s included.',
  },
  {
    title: 'We write and design it',
    body: 'We plan the pages and write the text in English, Malay, Mandarin or Cantonese. You tell us what to fix, and it goes live once you’re happy with it.',
  },
  {
    title: 'It belongs to you',
    body: 'The domain is in your name, and the website is yours once it’s paid for. We show you how to edit it, or look after it for you.',
  },
]

export default function Working() {
  return (
    <section className="relative -mt-7 rounded-t-[28px] bg-accent pb-24 pt-20 text-white md:pb-36 md:pt-32 lg:-mt-10 lg:rounded-t-[40px]">
      <Container>
        <Title size="xl" className="max-w-[11em]">
          You talk to the person who designs and builds your site
        </Title>
        <ol className="mt-14 grid gap-10 md:mt-24 lg:grid-cols-3 lg:gap-12">
          {steps.map((s) => (
            <li key={s.title}>
              <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.035em] md:text-[32px]">{s.title}</h3>
              <p className="mt-3 max-w-[28em] text-pretty text-[18px] leading-relaxed text-white/85">{s.body}</p>
            </li>
          ))}
        </ol>
        <Btn to="/about" tone="white" className="mt-14 hover:!bg-ink md:mt-20">
          More about us
        </Btn>
      </Container>
    </section>
  )
}
