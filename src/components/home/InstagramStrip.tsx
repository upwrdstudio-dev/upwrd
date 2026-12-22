import { Container, Btn } from '../ui'
import { designItems } from '../../data/designItems'
import { thumb } from '../../lib/images'
import { CONTACT } from '../../data/site'

const picks = ['butcher-meatballs', 'ascobeaut-banner', 'ecofoya-mattress', 'pigking-boxes', 'pigking-promo', 'butcher-singlesday']
const tiles = picks.map((p) => designItems.find((d) => d.image.includes(`/${p}.`))).filter((d) => d !== undefined)

export default function InstagramStrip() {
  return (
    <section className="border-t border-ink/10 bg-white pb-20 pt-16 md:pb-24">
      <Container className="text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">Follow us</p>
        <h2 className="mt-3 text-[24px] font-semibold md:text-[30px]">Find us on Instagram</h2>
        <Btn to={CONTACT.instagramUrl} variant="outline" className="mt-5 !py-2.5">
          {CONTACT.instagram}
        </Btn>
      </Container>
      <div className="mx-auto mt-10 grid max-w-[1440px] grid-cols-3 gap-1 px-1 md:grid-cols-6">
        {tiles.map((t) => (
          <a
            key={t.image}
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-square overflow-hidden bg-ink/5"
            aria-label={`${t.title} on Instagram`}
          >
            <img loading="lazy" decoding="async" src={thumb(t.image, 720)} alt="" className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
            <span className="absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/25" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  )
}
