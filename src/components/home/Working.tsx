import { Container, TextLink, Title } from '../ui'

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
    <section className="pt-24 md:pt-40">
      <Container>
        <Title className="max-w-[14em]">You talk to the person who designs and builds your site</Title>
        <ol className="mt-10 grid gap-9 md:mt-14 lg:grid-cols-3 lg:gap-12">
          {steps.map((s) => (
            <li key={s.title}>
              <h3 className="text-[21px] font-medium tracking-[-0.02em] md:text-[23px]">{s.title}</h3>
              <p className="mt-2.5 max-w-[28em] text-pretty text-[17px] leading-relaxed text-ink/75">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[17px]">
          <TextLink to="/about">More about us</TextLink>
        </p>
      </Container>
    </section>
  )
}
