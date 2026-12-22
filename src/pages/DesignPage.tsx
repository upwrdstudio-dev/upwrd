import { useState } from 'react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import Lightbox from '../components/Lightbox'
import { Pic, ratioOf } from '../components/Pic'
import { Container, TextLink } from '../components/ui'
import { designItems } from '../data/designItems'

const filters = ['Everything', 'Packaging', 'Posters', 'Banners'] as const

export default function DesignPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Everything')
  const [index, setIndex] = useState<number | null>(null)
  const items = filter === 'Everything' ? designItems : designItems.filter((i) => i.kind === filter)

  return (
    <>
      <SEO path="/design" />
      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Design' }]}
        title="Packaging, posters and banners"
        intro={
          <>
            For food brands, furniture shops, a cabinet maker and a beauty brand. Single designs{' '}
            <TextLink to="/#pricing">start at RM 150</TextLink>, or RM 800 a month for 8 social media posts.
          </>
        }
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label="Show">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`h-10 decoration-1 underline-offset-[6px] hover:text-accent ${filter === f ? 'font-medium underline' : 'text-ink/70'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHeader>

      <Container className="pb-20 md:pb-32">
        {/* Rows of equal height: each picture grows with its own proportions,
            up to --cap times the base height --h. */}
        <div className="flex flex-wrap gap-3">
          {items.map((item, i) => {
            const r = ratioOf(item.id)
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View larger: ${item.title}`}
                className="block bg-mist transition-opacity [--cap:1.9] [--h:180px] hover:opacity-90 sm:[--cap:1.4] sm:[--h:260px] lg:[--h:400px]"
                style={{ flex: `${r * 100} 1 calc(var(--h) * ${r.toFixed(3)})`, maxWidth: `min(100%, calc(var(--h) * var(--cap) * ${r.toFixed(3)}))`, aspectRatio: r }}
              >
                <Pic id={item.id} alt={item.title} sizes={`(min-width: 1024px) ${Math.round(r * 460)}px, (min-width: 640px) ${Math.round(r * 320)}px, ${Math.min(96, Math.round(r * 70))}vw`} />
              </button>
            )
          })}
        </div>
      </Container>

      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </>
  )
}
