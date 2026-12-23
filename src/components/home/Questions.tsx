import { Container, QA, TextLink, Title } from '../ui'
import { faqs } from '../../data/faqs'
import { guideMeta } from '../../data/guideMeta'

// The guides people ask about most before buying a website.
const picks = ['website-cost-malaysia', 'landing-page-vs-website', 'google-business-profile-malaysia', 'wordpress-vs-wix-vs-custom']

export default function Questions() {
  const list = picks.map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)

  return (
    <section id="faq" className="pb-24 pt-24 md:pb-36 md:pt-36">
      <Container>
        <Title>Before you ask</Title>
        <div className="mt-9 md:mt-12">
          <QA items={faqs} />
        </div>
        <p id="guides" className="mt-4 max-w-[46em] text-pretty text-[20px] leading-[1.7]">
          We’ve also written longer guides:{' '}
          {list.map((g) => (
            <span key={g.slug}>
              <TextLink to={`/guides/${g.slug}`}>{g.label}</TextLink>,{' '}
            </span>
          ))}
          and <TextLink to="/guides">{guideMeta.length - list.length} more</TextLink>.
        </p>
      </Container>
    </section>
  )
}
