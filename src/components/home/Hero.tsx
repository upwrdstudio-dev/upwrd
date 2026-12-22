import { Link } from 'react-router-dom'
import { Container, Btn } from '../ui'
import { Showcase } from '../Mockups'
import { projects } from '../../data/projects'

const find = (name: string) => projects.find((p) => p.name === name)!

const facts = [
  ['Websites from', 'RM 1,500'],
  ['We reply', 'Within 1 working day'],
  ['Studio', 'Kuala Lumpur, Malaysia'],
  ['We speak', 'English · BM · 中文 · 粵語'],
]

function Label({ children }: { children: string }) {
  return (
    <span className="absolute left-3 top-3 z-10 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink/75 backdrop-blur md:left-4 md:top-4 md:text-[13px]">
      {children}
    </span>
  )
}

export default function Hero() {
  const chihao = find('Chi Hao (吃好)')
  const brick = find('Justwine')
  const virtue = find('Virtue Trustee Berhad')

  return (
    <section className="pt-32 md:pt-44">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-balance font-display text-[46px] font-semibold leading-[0.96] tracking-[-0.045em] sm:text-[68px] lg:col-span-8 lg:text-[92px]">
            Websites that win you customers.
          </h1>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-pretty text-[17px] leading-relaxed text-ink/60 md:text-[18px]">
              UPWRD is a design studio in Kuala Lumpur. We design and build websites, online stores and social media design for
              small businesses across Malaysia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/#enquire" arrow>
                Start a project
              </Btn>
              <Btn to="/work" variant="outline">
                See our work
              </Btn>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-14 md:mt-20">
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-12">
          <Link to="/work" aria-label="See the Chi Hao project" className="group relative col-span-2 lg:col-span-6 lg:col-start-4 lg:row-start-1">
            <Label>Chi Hao · Restaurant</Label>
            <Showcase project={chihao} layout="browser" panelWidth="(min-width: 1024px) 46vw, 92vw" eager />
          </Link>
          <Link to="/work" aria-label="See the Justwine project" className="group relative lg:col-span-3 lg:col-start-1 lg:row-start-1">
            <Label>The Brick · Steakhouse</Label>
            <Showcase project={brick} layout="phone" panelWidth="(min-width: 1024px) 22vw, 46vw" eager className="h-full lg:aspect-auto" />
          </Link>
          <Link to="/work" aria-label="See the Virtue Trustee project" className="group relative lg:col-span-3 lg:col-start-10 lg:row-start-1">
            <Label>Virtue Trustee · Corporate</Label>
            <Showcase project={virtue} layout="phone" panelWidth="(min-width: 1024px) 22vw, 46vw" eager className="h-full lg:aspect-auto" />
          </Link>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/10 pt-8 md:mt-20 md:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[14px] text-ink/45">{k}</dt>
              <dd className="mt-1.5 text-[16px] font-medium md:text-[17px]">{v}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
