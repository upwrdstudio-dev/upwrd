import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { PicRow } from '../components/Pic'
import { Container, Title, TextLink } from '../components/ui'
import { projects, type Project } from '../data/projects'
import { concepts } from '../data/concepts'

function Case({ p }: { p: Project }) {
  return (
    <article className="border-t border-ink pt-5 md:pt-6">
      <div className="grid gap-x-6 gap-y-3 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Title size="md">{p.name}</Title>
          <p className="mt-1 text-[16px] text-ink/65">{p.what}</p>
        </div>
        <div className="max-w-[38em] text-[17px] leading-relaxed lg:col-span-8">
          <p className="text-pretty text-ink/80">{p.desc}</p>
          <p className="mt-3">
            {p.url ? <TextLink to={p.url}>{p.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}</TextLink> : <span className="text-ink/65">{p.note}</span>}
          </p>
        </div>
      </div>
      <div className="mt-7 space-y-3 md:mt-9">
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

      <Container className="space-y-20 md:space-y-32">
        {projects.map((p) => (
          <Case key={p.name} p={p} />
        ))}
      </Container>

      <section id="concepts" className="py-20 md:py-32">
        <Container>
          <div className="border-t border-ink pt-5 md:pt-6">
            <Title size="md">Practice sites</Title>
            <p className="mt-3 max-w-[38em] text-[17px] leading-relaxed text-ink/80">
              These three businesses don’t exist. We made them up to try ideas for a bakery, a spa and an accounting firm. Click around
              as much as you like, nothing gets ordered or booked.
            </p>
          </div>
          <PicRow
            className="mt-7 md:mt-9"
            groups={concepts.map((c) => [{ id: c.cover, alt: `${c.name}, a practice website for a ${c.what.toLowerCase()}`, caption: `${c.name}. ${c.desc}`, to: c.url }])}
          />
        </Container>
      </section>
    </>
  )
}
