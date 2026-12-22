import { Container, Title, TextLink, nb } from '../ui'
import { PicRow } from '../Pic'
import { CONTACT, whatsappLink } from '../../data/site'

export default function Hero() {
  return (
    <section className="pt-28 md:pt-36">
      <Container>
        <Title as="h1" size="xl" className="max-w-[19em]">
          Website and graphic design for Malaysian businesses, from a small studio in Kuala Lumpur
        </Title>
        <p className="mt-5 max-w-[38em] text-pretty text-[18px] leading-relaxed text-ink/80 md:mt-6 md:text-[19px]">
          We’ve built websites for restaurants, a steakhouse and a trust company, and designed packaging, posters and sale banners
          for shops and food brands. <TextLink to="/#pricing">{nb('Websites start at RM 1,500')}</TextLink>. To talk about yours, WhatsApp{' '}
          <TextLink to={whatsappLink()} className="whitespace-nowrap">
            {CONTACT.whatsappDisplay}
          </TextLink>
          .
        </p>

        <PicRow
          eager
          className="mt-10 md:mt-14"
          groups={[
            [{ id: 'chihao-home', alt: 'Website for Chi Hao, a Chinese restaurant in TTDI', caption: 'Chi Hao 吃好, restaurant website', to: '/work' }],
            [
              { id: 'pigking-boxes', alt: 'Two red PigKing blind boxes with a pig mascot', caption: 'PigKing blind box', to: '/design' },
              { id: 'ascobeaut-poster', alt: 'Pink product poster for Asco Beaut', caption: 'Asco Beaut poster', to: '/design' },
            ],
          ]}
        />
        <PicRow
          className="mt-5 md:mt-7"
          groups={[
            [
              { id: 'ecofoya-mattress', alt: 'Mattress poster for Eco Foya', caption: 'Eco Foya poster', to: '/design' },
              { id: 'brick-home', alt: 'Website for The Brick, a steakhouse and wine bar', caption: 'The Brick, steakhouse website', to: '/work' },
            ],
            [{ id: 'virtue-home', alt: 'Website for Virtue Trustee, a trust company', caption: 'Virtue Trustee, corporate website', to: '/work' }],
          ]}
        />
      </Container>
    </section>
  )
}
