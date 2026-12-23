import { ArrowLink, Container, Title } from '../ui'
import { Pic, ratioOf, type PicId } from '../Pic'
import { useThrough } from '../../lib/useThrough'
import { designItems } from '../../data/designItems'

const rows: PicId[][] = [
  ['ascobeaut-poster', 'pigking-boxes', 'pigking-rendang-packaging', 'ecofoya-sofa', 'pigking-promo', 'pigking-curry-packaging', 'ecofoya-mattress', 'pigking-packaging'],
  ['butcher-mothersday', 'butcher-singlesday', 'butcher-1212sale', 'butcher-meatballs'],
]

// Two rows that slide past each other as the page scrolls. On a phone each
// row can also be swiped.
export default function Print() {
  const ref = useThrough<HTMLDivElement>((el, t) => {
    for (const [i, row] of [...el.children].entries()) {
      const strip = row.firstElementChild as HTMLElement
      const spare = strip.scrollWidth - row.clientWidth
      const travel = Math.min(spare, window.innerWidth * 0.55)
      strip.style.transform = `translate3d(${(i ? -spare * 0.5 + travel * (t - 0.5) : -travel * t).toFixed(1)}px,0,0)`
    }
  })

  return (
    <section id="design" className="overflow-hidden pt-24 md:pt-40">
      <Container className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[1.35fr_1fr]">
        <Title>Packaging, posters and banners too</Title>
        <div className="lg:justify-self-end">
          <p className="max-w-[28em] text-pretty text-ink/70 lg:text-[20px]">
            So your box, your poster and your website look like they come from the same company.
          </p>
          <ArrowLink to="/design" className="mt-4 text-accent">
            See all the designs
          </ArrowLink>
        </div>
      </Container>
      <div ref={ref} className="mt-10 space-y-4 md:mt-16 md:space-y-5">
        {rows.map((ids, i) => (
          <div key={i} className="overflow-visible">
            <div className="flex w-max gap-4 px-5 will-change-transform md:gap-5 md:px-10">
              {ids.map((id) => (
                <div
                  key={id}
                  className={`shrink-0 overflow-hidden rounded-[16px] bg-fog md:rounded-[24px] ${i ? 'h-[120px] md:h-[clamp(180px,17vw,290px)]' : 'h-[300px] md:h-[clamp(380px,36vw,600px)]'}`}
                  style={{ aspectRatio: ratioOf(id) }}
                >
                  <Pic id={id} alt={designItems.find((d) => d.id === id)!.title} sizes={i ? '(min-width: 768px) 54vw, 380px' : '(min-width: 768px) 30vw, 300px'} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
