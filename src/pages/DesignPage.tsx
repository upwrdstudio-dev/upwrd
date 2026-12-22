import { useState } from 'react'
import SEO from '../components/SEO'
import PageBanner from '../components/PageBanner'
import Lightbox from '../components/Lightbox'
import { Container } from '../components/ui'
import { designItems, shuffle } from '../data/designItems'
import { photo, thumb } from '../lib/images'

const categories = ['All', ...Array.from(new Set(designItems.map((i) => i.category)))]

export default function DesignPage() {
  const [active, setActive] = useState('All')
  const [items] = useState(() => shuffle(designItems))
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <>
      <SEO path="/design" />
      <PageBanner
        image={photo('swatches')}
        imageAlt="Colour swatches and design work on a desk"
        eyebrow="Design portfolio"
        title="Design Work"
        intro="Social campaigns, packaging and marketing materials for F&B, beauty and furniture brands."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Design' }]}
      />

      <section className="bg-white py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                  active === c ? 'border-accent bg-accent text-white' : 'border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
            {filtered.map((item) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setLightboxIndex(items.indexOf(item))}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl bg-ink/5 text-left md:mb-4"
              >
                <img
                  loading="lazy"
                  src={thumb(item.image, 720)}
                  decoding="async"
                  alt={`${item.category}: ${item.title}`}
                  className="block h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent-soft">{item.category}</span>
                  <span className="text-sm font-medium text-white">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <Lightbox items={items} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />
    </>
  )
}
