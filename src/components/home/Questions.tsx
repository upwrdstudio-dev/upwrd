import { Btn, Container, QA, Split, Title } from '../ui'
import GuideTiles from '../GuideTiles'
import { faqs } from '../../data/faqs'
import { guideMeta } from '../../data/guideMeta'

// The guides people ask about most before buying a website.
const picks = ['website-cost-malaysia', 'landing-page-vs-website', 'google-business-profile-malaysia', 'wordpress-vs-wix-vs-custom']

export default function Questions() {
  const list = picks.map((slug) => guideMeta.find((g) => g.slug === slug)).filter((g) => g !== undefined)

  return (
    <div className="relative -mt-7 rounded-t-[28px] bg-white lg:-mt-10 lg:rounded-t-[40px]">
      <Split id="faq" title="Questions we get a lot" className="pt-20 md:pt-32">
        <QA items={faqs} name="faq" />
      </Split>

      <section id="guides" className="pb-24 pt-20 md:pb-40 md:pt-36">
        <Container>
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <Title>Longer answers</Title>
            <Btn to="/guides" className="self-start md:self-end">
              All guides
            </Btn>
          </div>
          <div className="mt-10 md:mt-14">
            <GuideTiles guides={list} />
          </div>
        </Container>
      </section>
    </div>
  )
}
