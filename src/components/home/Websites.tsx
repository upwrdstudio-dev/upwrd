import { Pic } from '../Pic'
import { Btn, Title } from '../ui'
import { useScrub } from '../../lib/useScrub'
import { projects, type Project } from '../../data/projects'

const live = projects.filter((p) => p.long)

// A full-screen panel in the client's own colour. The panel stays put while
// their website scrolls inside it, then the next one slides over the top.
function Panel({ p, last }: { p: Project; last: boolean }) {
  const ref = useScrub<HTMLElement>()
  const { long, tall } = p
  if (!long || !tall) return null

  return (
    <article
      ref={ref}
      className={`relative -mt-7 first:-mt-7 lg:-mt-[100vh] lg:first:-mt-10 ${last ? 'lg:h-[190vh]' : 'lg:h-[250vh]'}`}
    >
      <div
        className="relative overflow-hidden rounded-t-[28px] lg:sticky lg:top-0 lg:h-screen lg:rounded-t-[40px]"
        style={{ backgroundColor: p.color, color: p.light ? '#0B0B0D' : '#fff' }}
      >
        <div className="px-5 pt-12 md:px-10 md:pt-16 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[33%] lg:max-w-[560px] lg:flex-col lg:justify-between lg:pb-14 lg:pr-0 lg:pt-20">
          <div>
            <Title as="h3" size="lg">
              {p.name}
            </Title>
            <p className="mt-3 text-[18px] opacity-75 md:text-[20px]">{p.what}</p>
          </div>
          <div className="mt-6 max-w-[30em] lg:mt-0 lg:pr-16">
            <p className="text-pretty text-[17px] leading-relaxed md:text-[18px]">{p.short}</p>
            {p.url && (
              <Btn to={p.url} tone={p.light ? 'ink' : 'white'} className="mt-6">
                Visit {p.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}
              </Btn>
            )}
          </div>
        </div>

        {/* Large screens: the desktop site, with the phone version in front. */}
        <div className="relative mx-10 mt-12 hidden h-[58vw] overflow-hidden rounded-t-2xl bg-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] md:block lg:absolute lg:bottom-0 lg:left-[37%] lg:right-10 lg:top-[11vh] lg:m-0 lg:h-auto">
          <div data-scrub className="will-change-transform">
            <Pic id={long} alt={`${p.name} website`} sizes="(min-width: 1024px) 62vw, 92vw" />
          </div>
        </div>
        <div className="relative mx-auto mt-10 h-[124vw] w-[74%] overflow-hidden rounded-t-[36px] border-[7px] border-b-0 border-ink bg-ink shadow-[0_0_0_1px_rgba(255,255,255,0.28),0_30px_70px_-20px_rgba(0,0,0,0.6)] md:hidden lg:absolute lg:-bottom-[5vh] lg:left-[31.5%] lg:m-0 lg:block lg:h-[clamp(320px,52vh,520px)] lg:w-[clamp(168px,14.5vw,250px)] lg:rounded-[34px]">
          <div data-scrub className="overflow-hidden rounded-t-[29px] will-change-transform">
            <Pic id={tall} alt={`${p.name} website on a phone`} sizes="(min-width: 1024px) 15vw, 74vw" />
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Websites() {
  return (
    <section id="work" aria-labelledby="websites-title">
      <h2 id="websites-title" className="sr-only">
        Websites we’ve built
      </h2>
      <div>
        {live.map((p, i) => (
          <Panel key={p.name} p={p} last={i === live.length - 1} />
        ))}
      </div>
    </section>
  )
}
