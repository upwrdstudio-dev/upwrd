import { Pic } from '../Pic'
import { Container, TextLink, Title } from '../ui'
import { useScrub } from '../../lib/useScrub'
import { projects, type Project } from '../../data/projects'

const live = projects.filter((p) => p.long)

// One client site. The picture is a window onto the real page, and the page
// scrolls inside it as you go past. On large screens it starts further down
// (p.from), because the top of each site is already in the hero.
function Site({ p, large = false }: { p: Project; large?: boolean }) {
  const ref = useScrub<HTMLElement>()
  const { long, tall, url, from = 0 } = p
  if (!long || !tall || !url) return null

  return (
    <article ref={ref}>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${p.name} website`} className="block">
        <div className={`hidden overflow-hidden bg-mist md:block ${large ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          <div data-scrub={from} style={{ transform: `translate3d(0, ${-from * 100}%, 0)` }} className="will-change-transform">
            <Pic id={long} alt={`${p.name} website`} sizes={large ? '100vw' : '46vw'} />
          </div>
        </div>
        <div className="aspect-[4/5] overflow-hidden bg-mist md:hidden">
          <div data-scrub={0} className="will-change-transform">
            <Pic id={tall} alt={`${p.name} website on a phone`} sizes="100vw" />
          </div>
        </div>
      </a>
      <div className={`mt-4 md:mt-5 ${large ? 'px-5 md:grid md:grid-cols-2 md:gap-6 md:px-10' : 'px-5 md:px-0'}`}>
        <Title as="h3" size="sm">
          {p.name}, <span className="font-normal">{p.what}</span>
        </Title>
        <p className={`mt-1.5 max-w-[34em] text-pretty ${large ? 'md:mt-0' : ''}`}>
          {p.short} <TextLink to={url}>{url.replace(/^https:\/\/(www\.)?|\/$/g, '')}</TextLink>
        </p>
      </div>
    </article>
  )
}

export default function Websites() {
  const [first, ...rest] = live
  return (
    <section id="work" className="pt-16 md:pt-24">
      <h2 className="sr-only">Websites</h2>
      <div className="mx-auto max-w-[1920px]">
        <Site p={first} large />
      </div>
      <div className="mx-auto mt-14 grid max-w-site gap-14 md:mt-20 md:grid-cols-2 md:gap-6 md:px-10">
        {rest.map((p) => (
          <Site key={p.name} p={p} />
        ))}
      </div>
      <Container className="mt-12 md:mt-16">
        <TextLink to="/work">More pictures of each site</TextLink>
      </Container>
    </section>
  )
}
