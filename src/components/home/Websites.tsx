import { Container, Title, TextLink } from '../ui'
import { Pic, PicRow } from '../Pic'
import { projects, type Project } from '../../data/projects'

const [chihao, brick, virtue] = projects

function About({ p }: { p: Project }) {
  return (
    <>
      <Title as="h3" size="md">
        {p.name}
      </Title>
      <p className="mt-1 text-[16px] text-ink/65">{p.what}</p>
      <p className="mt-4 max-w-[36em] text-pretty text-[17px] leading-relaxed text-ink/80">{p.desc}</p>
      {p.url && (
        <p className="mt-4 text-[17px]">
          <TextLink to={p.url}>{p.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}</TextLink>
        </p>
      )}
    </>
  )
}

// Three projects, each laid out to suit its own pictures.
export default function Websites() {
  return (
    <section id="work" className="pt-20 md:pt-32">
      <Container>
        <Title>Websites</Title>

        <article className="mt-8 md:mt-10">
          <PicRow
            groups={[
              [chihao.rows[0][0][0]],
              [{ ...chihao.rows[0][1][0] }],
            ]}
            className="[&>div:nth-child(2)]:hidden md:[&>div:nth-child(2)]:flex"
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <About p={chihao} />
            </div>
          </div>
        </article>

        <article className="mt-16 grid gap-6 md:mt-28 lg:grid-cols-12 lg:items-end">
          <div className="order-2 lg:order-1 lg:col-span-4">
            <About p={brick} />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-8">
            <Pic {...brick.rows[0][1][0]} sizes="(min-width: 1024px) 64vw, 96vw" />
          </div>
        </article>

        <article className="mt-16 grid gap-6 md:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Pic {...virtue.rows[0][0][0]} sizes="(min-width: 1024px) 48vw, 96vw" />
          </div>
          <div className="lg:col-span-5">
            <About p={virtue} />
          </div>
        </article>

        <p className="mt-12 text-[17px] md:mt-16">
          <TextLink to="/work">More screens from each site, and three practice sites you can click around</TextLink>
        </p>
      </Container>
    </section>
  )
}
