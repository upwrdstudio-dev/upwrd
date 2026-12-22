import { Container, Title, TextLink } from '../ui'

export default function Working() {
  return (
    <section className="pt-20 md:pt-32">
      <Container className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <Title className="lg:col-span-4">How it goes</Title>
        <div className="max-w-[34em] space-y-5 text-pretty text-[19px] leading-[1.6] md:text-[21px] lg:col-span-8 lg:pt-1.5">
          <p>
            Send us your website or Instagram on WhatsApp. We’ll look at it and tell you what we’d change, for free. If you want to go
            ahead, you get a price and a list of what’s included.
          </p>
          <p>
            Then we write and design the pages, you tell us what to fix, and it goes live once you’re happy with it. The person
            replying to your messages is the same person designing and building your site.
          </p>
          <p>
            The domain is in your name, and the website is yours once it’s paid for. We can do all of this in English, Malay, Mandarin
            or Cantonese. <TextLink to="/about">More about us</TextLink>
          </p>
        </div>
      </Container>
    </section>
  )
}
