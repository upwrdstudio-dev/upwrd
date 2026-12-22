import { useState } from 'react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import Lightbox from '../components/Lightbox'
import { Container } from '../components/ui'
import { designItems, shuffle } from '../data/designItems'
import { thumb } from '../lib/images'

const categories = ['All', ...Array.from(new Set(designItems.map((i) => i.category)))]

export default function DesignPage() {
  const [active, setActive] = useState('All')
  const [items] = useState(() => shuffle(designItems))
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <>
      <SEO path="/design" />
      <PageHeader
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Design' }]}
        title="Design for social, print and packaging."
        intro="Social media campaigns, posters, packaging and menus for F&B, beauty and furniture brands, designed to match their websites."
      />

      <section className="pb-24 md:pb-36">
        <Container>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={`h-10 rounded-full border px-4 text-[14px] font-medium transition-colors ${
                  active === c ? 'border-ink bg-ink text-white' : 'border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 columns-2 gap-3 md:columns-3 md:gap-4">
            {filtered.map((item) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setLightboxIndex(items.indexOf(item))}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[14px] bg-stone text-left md:mb-4 md:rounded-[18px]"
              >
                <img
                  loading="lazy"
                  src={thumb(item.image, 720)}
                  decoding="async"
                  alt={`${item.category}: ${item.title}`}
                  className="block h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-xl bg-white/90 px-4 py-3 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="block text-[14px] font-medium text-ink">{item.title}</span>
                  <span className="block text-[13px] text-ink/55">{item.category}</span>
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
