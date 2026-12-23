import { Container, TextLink, Title } from '../ui'

export default function Working() {
  return (
    <section className="pt-24 md:pt-36">
      <Container className="lg:grid lg:grid-cols-2 lg:gap-24 xl:gap-36">
        <Title className="max-w-[12em]">You talk to the person who builds your site</Title>
        <div className="mt-6 max-w-[34em] space-y-5 text-pretty text-[20px] lg:mt-2 lg:text-[21px]">
          <p>
            Send us your website or your Instagram on WhatsApp. We’ll tell you what we’d change, and we don’t charge for that. If you
            want to go ahead, you get a price and a list of what’s included.
          </p>
          <p>
            Then we plan the pages and write the text, in English, Malay, Mandarin or Cantonese. You tell us what to fix. It goes online
            when you’re happy with it.
          </p>
          <p>
            The domain is in your name and the site is yours once it’s paid for. We show you how to edit it, or we can look after it for
            you. <TextLink to="/about">More about us</TextLink>
          </p>
        </div>
      </Container>
    </section>
  )
}
