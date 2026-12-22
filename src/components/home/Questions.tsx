import { Btn, Container, QA, Split, Title } from '../ui'
import GuideTiles from '../GuideTiles'
import { faqs } from '../../data/faqs'
import { guideMeta } from '../../data/guideMeta'

// The guides people ask about most before buying a website.
const picks = ['website-cost-malaysia', 'landing-page-vs-website', 'google-business-profile-malaysia', 'wordpress-vs-wix-vs-custom']

export default function Questions() {
  const list = picks.map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)

  return (
    <>
      <Split id="faq" title="Questions we get a lot" className="pt-24 md:pt-40">
        <QA items={faqs} name="faq" />
      </Split>

      <section id="guides" className="pb-24 pt-24 md:pb-40 md:pt-40">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <Title>Longer answers</Title>
            <Btn to="/guides" tone="line">
              All guides
            </Btn>
          </div>
          <div className="mt-9 md:mt-12">
            <GuideTiles guides={list} />
          </div>
        </Container>
      </section>
    </>
  )
}
