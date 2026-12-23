import { ArrowLink, Container, QA, Title } from '../ui'
import GuideList from '../GuideList'
import { faqs } from '../../data/faqs'
import { guideMeta } from '../../data/guideMeta'

// The guides people ask about most before buying a website.
const picks = ['website-cost-malaysia', 'landing-page-vs-website', 'google-business-profile-malaysia', 'wordpress-vs-wix-vs-custom']

export default function Questions() {
  const list = picks.map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)

  return (
    <>
      <section id="faq" className="pt-24 md:pt-40">
        <Container className="grid gap-x-10 gap-y-9 lg:grid-cols-[1fr_1.35fr]">
          <Title className="max-w-[8em]">Before you ask</Title>
          <QA items={faqs} />
        </Container>
      </section>
      <section id="guides" className="pb-24 pt-24 md:pb-40 md:pt-40">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <Title>Guides for business owners</Title>
            <ArrowLink to="/guides" className="text-accent md:pb-2">
              All {guideMeta.length} guides
            </ArrowLink>
          </div>
          <div className="mt-9 md:mt-14">
            <GuideList guides={list} />
          </div>
        </Container>
      </section>
    </>
  )
}
