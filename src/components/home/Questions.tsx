import { Container, Title, TextLink, QA } from '../ui'
import GuideList from '../GuideList'
import { faqs } from '../../data/faqs'
import { guideMeta } from '../../data/guideMeta'

// The guides people ask about most before buying a website.
const picks = ['website-cost-malaysia', 'landing-page-vs-website', 'google-business-profile-malaysia', 'wordpress-vs-wix-vs-custom']

export default function Questions() {
  const list = picks.map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)

  return (
    <section id="faq" className="py-20 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-8 lg:pr-10">
          <Title>Questions we get a lot</Title>
          <div className="mt-8 md:mt-10">
            <QA items={faqs} />
          </div>
        </div>
        <div id="guides" className="lg:col-span-4">
          <Title size="md" className="lg:pt-3">
            Longer answers
          </Title>
          <div className="mt-6 md:mt-[42px]">
            <GuideList guides={list} />
          </div>
          <p className="mt-5 text-[16px]">
            <TextLink to="/guides">All guides</TextLink>
          </p>
        </div>
      </Container>
    </section>
  )
}
