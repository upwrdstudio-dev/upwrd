import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { Pic, PicRow } from '../components/Pic'
import { ArrowLink, Container, Title, TextLink } from '../components/ui'
import { projects, type Project } from '../data/projects'
import { samples } from '../data/samples'

function Case({ p }: { p: Project }) {
  return (
    <article>
      <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <Title>{p.name}</Title>
          <p className="mt-3 text-ink/60 first-letter:uppercase md:text-[20px]">{p.what}</p>
        </div>
        <div className="max-w-[34em]">
          <p className="text-pretty text-ink/75">{p.desc}</p>
          {p.url ? (
            <ArrowLink to={p.url} className="mt-4 text-accent">
              Visit {p.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}
            </ArrowLink>
          ) : (
            <p className="mt-4 text-ink/60">{p.note}</p>
          )}
        </div>
      </div>
      <div className="mt-7 space-y-3 md:mt-10 md:space-y-5">
        {p.rows.map((groups) => (
          <PicRow key={groups[0][0].id} groups={groups} />
        ))}
      </div>
    </article>
  )
}

export default function WorkPage() {
  return (
    <>
      <SEO path="/work" />
      <PageHeader
        title="Websites we’ve designed and built"
        intro={
          <>
            Three restaurants and a trust company, all in the Klang Valley. Packaging and posters are on the{' '}
            <TextLink to="/design">design page</TextLink>, and there are <TextLink to="/work#concepts">four sample sites</TextLink> you can click through.
          </>
        }
      />

      <Container className="space-y-24 pb-24 pt-14 md:space-y-40 md:pb-40 md:pt-24">
        {projects.map((p) => (
          <Case key={p.name} p={p} />
        ))}
      </Container>

      <section id="concepts" className="bg-fog py-20 md:py-36">
        <Container>
          <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[1.35fr_1fr]">
            <Title>Sample sites you can try</Title>
            <p className="max-w-[34em] text-pretty text-ink/75">
              We made these to show what we’d build for other kinds of business. The websites work, but the businesses are made up, and so
              are the reviews and numbers on them.
            </p>
          </div>
          <ul className="mt-9 grid gap-x-5 gap-y-10 md:mt-14 md:grid-cols-2 md:gap-y-14">
            {samples.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="group block">
                  <span className="block overflow-hidden rounded-[12px] bg-white transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5 md:rounded-[20px]">
                    <Pic id={s.pic} alt={`First screen of the ${s.name} sample website`} sizes="(min-width: 1360px) 630px, (min-width: 768px) 46vw, 92vw" />
                  </span>
                  <h3 className="display-sm mt-5 text-[22px] group-hover:text-accent md:text-[26px]">{s.name}</h3>
                  <p className="mt-1 text-ink/70">{s.what}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
