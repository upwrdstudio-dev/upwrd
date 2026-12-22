import { Pic } from '../Pic'
import { Btn, Container, TextLink, Title } from '../ui'
import { useScrub } from '../../lib/useScrub'
import { projects, type Project } from '../../data/projects'

const live = projects.filter((p) => p.long)

// One client site. The picture moves down the page a little as you scroll past.
function Site({ p, large = false }: { p: Project; large?: boolean }) {
  const ref = useScrub<HTMLElement>()
  const { long, tall, url } = p
  if (!long || !tall || !url) return null

  return (
    <article ref={ref}>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${p.name} website`} className="block">
        <div className={`hidden overflow-hidden rounded-2xl bg-mist md:block ${large ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          <div data-scrub className="will-change-transform">
            <Pic id={long} alt={`${p.name} website`} sizes={large ? '94vw' : '46vw'} />
          </div>
        </div>
        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-mist md:hidden">
          <div data-scrub className="will-change-transform">
            <Pic id={tall} alt={`${p.name} website on a phone`} sizes="92vw" />
          </div>
        </div>
      </a>
      <div className={`mt-5 grid gap-x-6 gap-y-3 md:mt-6 ${large ? 'lg:grid-cols-2' : ''}`}>
        <div>
          <Title as="h3" size="sm">
            {p.name}
          </Title>
          <p className="mt-1.5 text-[17px] text-ink/60">{p.what}</p>
        </div>
        <div className="max-w-[34em] text-[17px] leading-relaxed text-ink/75">
          <p className="text-pretty">{p.short}</p>
          <p className="mt-3 text-ink">
            <TextLink to={url}>{url.replace(/^https:\/\/(www\.)?|\/$/g, '')}</TextLink>
          </p>
        </div>
      </div>
    </article>
  )
}

export default function Websites() {
  const [first, ...rest] = live
  return (
    <section id="work" className="pt-20 md:pt-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Title>Websites</Title>
          <Btn to="/work" tone="line">
            All websites
          </Btn>
        </div>
        <div className="mt-9 md:mt-12">
          <Site p={first} large />
        </div>
        <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-6">
          {rest.map((p) => (
            <Site key={p.name} p={p} />
          ))}
        </div>
      </Container>
    </section>
  )
}
