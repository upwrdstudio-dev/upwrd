import { useEffect, useState } from 'react'
import { Btn, Container, Title, nb } from '../ui'
import { Pic, type PicId } from '../Pic'
import { whatsappLink } from '../../data/site'

type Tile = { id: PicId; alt: string; ratio?: number }

const wide: Tile[] = [
  { id: 'chihao-menu', alt: 'Menu page of the Chi Hao website with photos of each dish', ratio: 1.35 },
  { id: 'brick-inside', alt: 'Food photos on The Brick website', ratio: 1.5 },
  { id: 'chihao-rooms', alt: 'Private rooms on the Chi Hao website' },
  { id: 'brick-chef', alt: 'Chef section on The Brick website' },
  { id: 'chihao-home', alt: 'Website for Chi Hao, a Chinese restaurant' },
  { id: 'virtue-home', alt: 'Website for Virtue Trustee, a trust company' },
]
const narrow: Tile[] = [
  { id: 'ascobeaut-poster', alt: 'Product poster for Asco Beaut' },
  { id: 'chihao-tall', alt: 'Chi Hao website on a phone', ratio: 0.5 },
  { id: 'ecofoya-sofa', alt: 'Sofa promotion for Eco Foya' },
  { id: 'brick-tall', alt: 'The Brick website on a phone', ratio: 0.5 },
  { id: 'ecofoya-mattress', alt: 'Mattress poster for Eco Foya' },
]

// One column of work drifting upwards. The list is drawn twice so the loop
// has no visible join.
function Column({ tiles, sizes, seconds, className = '' }: { tiles: Tile[]; sizes: string; seconds: number; className?: string }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <div className="wall-column" style={{ animationDuration: `${seconds}s` }}>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="space-y-3 pb-3 md:space-y-5 md:pb-5">
            {tiles.map((t, i) => (
              <div key={t.id} className="overflow-hidden rounded-xl bg-white/10 md:rounded-2xl" style={{ aspectRatio: t.ratio }}>
                <Pic id={t.id} alt={t.alt} sizes={sizes} eager={copy === 0 && i < 3} className={t.ratio ? 'block h-full w-full object-cover object-top' : undefined} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  // The next section slides over the hero, so stop the wall once it's covered.
  const [covered, setCovered] = useState(false)
  useEffect(() => {
    const onScroll = () => setCovered(window.scrollY > window.innerHeight)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-white lg:sticky lg:top-0">
      <div className={`absolute inset-x-0 bottom-[440px] top-0 md:bottom-[500px] overflow-hidden px-3 lg:bottom-0 lg:left-[47%] lg:px-0 ${covered ? 'wall-paused' : ''}`}>
        <div className="flex gap-3 md:gap-5 lg:pr-5">
          <Column tiles={wide} seconds={90} sizes="(min-width: 1024px) 36vw, 62vw" className="flex-[1.75]" />
          <Column tiles={narrow} seconds={64} sizes="(min-width: 1024px) 20vw, 36vw" className="flex-1" />
        </div>
      </div>
      {/* Darkens the wall towards the text: from below on phones, from the left on large screens. */}
      <div className="absolute inset-x-0 bottom-[439px] h-56 md:bottom-[499px] bg-[linear-gradient(to_top,#0B0B0D,rgba(11,11,13,0))] lg:inset-y-0 lg:h-auto lg:bg-[linear-gradient(to_right,#0B0B0D_46%,rgba(11,11,13,0.35)_54%,rgba(11,11,13,0)_62%)]" />
      <div className="absolute inset-x-0 top-0 h-44 bg-[linear-gradient(to_bottom,rgba(11,11,13,0.92),rgba(11,11,13,0))]" />

      <Container className="relative flex h-full flex-col justify-end pb-9 md:pb-14">
        <Title as="h1" size="hero" className="max-w-[6.6em]">
          Websites and design for Malaysian businesses
        </Title>
        <p className="mt-5 max-w-[27em] text-pretty text-[18px] leading-relaxed text-white/75 md:text-[20px] lg:mt-[3vh]">
          We’re a small studio in Kuala Lumpur. We design and build websites, and do the packaging and posters too.{' '}
          {nb('Websites start at RM 1,500.')}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-[3.4vh]">
          <Btn to={whatsappLink()} tone="blue">
            WhatsApp us
          </Btn>
          <Btn to="/work" tone="line">
            See our work
          </Btn>
        </div>
      </Container>
    </section>
  )
}
