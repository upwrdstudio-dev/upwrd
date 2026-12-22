import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { PicRow } from '../components/Pic'
import { Btn, Container, Title, TextLink } from '../components/ui'
import { projects, type Project } from '../data/projects'
import { concepts } from '../data/concepts'

function Case({ p }: { p: Project }) {
  return (
    <article className="rounded-[24px] px-4 pb-4 pt-9 md:rounded-[40px] md:px-8 md:pb-8 md:pt-16" style={{ backgroundColor: p.color, color: p.light ? '#0B0B0D' : '#fff' }}>
      <div className="grid gap-x-6 gap-y-6 px-1 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Title>{p.name}</Title>
          <p className="mt-3 text-[18px] opacity-75 md:text-[20px]">{p.what}</p>
        </div>
        <div className="lg:col-span-5">
          <p className="max-w-[34em] text-pretty text-[18px] leading-relaxed">{p.desc}</p>
          {p.url ? (
            <Btn to={p.url} tone={p.light ? 'ink' : 'white'} className="mt-6">
              Visit {p.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}
            </Btn>
          ) : (
            <p className="mt-5 text-[17px] font-medium">{p.note}</p>
          )}
        </div>
      </div>
      <div className="mt-9 space-y-3 md:mt-16 md:space-y-5">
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
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Work' }]}
        title="Websites we’ve designed and built"
        intro={
          <>
            Three restaurants and a trust company, all in the Klang Valley. For packaging, posters and banners, see{' '}
            <TextLink to="/design">Design</TextLink>.
          </>
        }
      />

      <div className="bg-[linear-gradient(to_bottom,#0B0B0D_50vh,#fff_50vh)]">
      <div className="mx-auto max-w-[1760px] space-y-3 px-3 md:space-y-5 md:px-5">
        {projects.map((p) => (
          <Case key={p.name} p={p} />
        ))}
      </div>
      </div>

      <section id="concepts" className="py-20 md:py-36">
        <Container>
          <div>
            <Title>Practice sites</Title>
            <p className="mt-5 max-w-[34em] text-[19px] leading-relaxed text-ink/75">
              These three businesses don’t exist. We made them up to try ideas for a bakery, a spa and an accounting firm. Click around
              as much as you like, nothing gets ordered or booked.
            </p>
          </div>
          <PicRow
            className="mt-10 md:mt-14"
            groups={concepts.map((c) => [{ id: c.cover, alt: `${c.name}, a practice website for a ${c.what.toLowerCase()}`, caption: `${c.name}. ${c.desc}`, to: c.url }])}
          />
        </Container>
      </section>
    </>
  )
}
