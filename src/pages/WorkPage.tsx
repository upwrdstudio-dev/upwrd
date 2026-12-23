import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { PicRow } from '../components/Pic'
import { Container, Title, TextLink } from '../components/ui'
import { projects, type Project } from '../data/projects'

function Case({ p }: { p: Project }) {
  return (
    <article>
      <div className="grid gap-x-6 gap-y-3 md:grid-cols-2">
        <div>
          <Title>{p.name}</Title>
          <p className="mt-1.5 first-letter:uppercase">{p.what}</p>
        </div>
        <p className="max-w-[34em] text-pretty text-[20px] md:pt-2">
          {p.desc} {p.url ? <TextLink to={p.url}>Visit {p.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}</TextLink> : p.note}
        </p>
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
            <TextLink to="/design">design page</TextLink>.
          </>
        }
      />

      <Container className="space-y-24 pb-24 pt-14 md:space-y-40 md:pb-40 md:pt-24">
        {projects.map((p) => (
          <Case key={p.name} p={p} />
        ))}
      </Container>
    </>
  )
}
