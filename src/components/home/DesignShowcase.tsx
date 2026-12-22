import { Link } from 'react-router-dom'
import { Container, SectionTitle, Btn } from '../ui'
import Reveal from '../Reveal'
import { designItems } from '../../data/designItems'
import { thumb } from '../../lib/images'

const picks = [
  'butcher-1212sale',
  'ascobeaut-poster',
  'ecofoya-sofa',
  'pigking-packaging',
  'butcher-mothersday',
  'cabinetry-poster',
  'mrpig-packaging',
  'pigking-curry-packaging',
]
const gallery = picks.map((p) => designItems.find((d) => d.image.includes(`/${p}.`))).filter((d) => d !== undefined)

export default function DesignShowcase() {
  return (
    <section id="design" className="bg-white py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            center
            eyebrow="Design work"
            title={
              <>
                Campaigns, packaging <span className="text-accent">& social media.</span>
              </>
            }
            intro="Posts, posters and packaging for F&B, beauty and furniture brands, designed to match their websites."
          />
        </Reveal>

        <Reveal>
          <div className="mt-12 grid grid-cols-2 gap-1.5 md:grid-cols-4">
            {gallery.map((item) => (
              <Link key={item.image} to="/design" className="group relative block aspect-square overflow-hidden bg-ink/5">
                <img
                  loading="lazy"
                  decoding="async"
                  src={thumb(item.image, 720)}
                  alt={`${item.category}: ${item.title}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent-soft">{item.category}</span>
                  <span className="text-sm font-medium text-white">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 text-center">
          <Btn to="/design">View Design Portfolio</Btn>
        </div>
      </Container>
    </section>
  )
}
