import { Container, Eyebrow, Btn, Photo, Check } from '../ui'
import BrowserFrame from '../BrowserFrame'
import { photo } from '../../lib/images'
import { projects } from '../../data/projects'

const promises = ['Fixed quotes from RM 1,500', 'You own your website', 'Reply within 1 working day']

export default function Hero() {
  const featured = projects[0]

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white lg:min-h-[760px]">
      <Photo
        base={photo('sketch')}
        alt="A web designer sketching page layouts beside a phone"
        eager
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" aria-hidden="true" />

      <Container className="relative grid items-center gap-14 pb-16 pt-32 lg:grid-cols-12 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-7">
          <Eyebrow tone="dark">Website design studio · Kuala Lumpur</Eyebrow>
          <h1 className="mt-5 text-balance text-[36px] font-semibold leading-[1.15] tracking-[-0.01em] sm:text-5xl lg:text-[56px]">
            Websites that move your business <span className="text-accent-soft">upward.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-white/80 md:text-base">
            Website design for small businesses in Kuala Lumpur and across Malaysia: fast, mobile-first websites and on-brand
            social media design, made to work together and bring in more customers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Btn to="/#enquire">Free Website Check</Btn>
            <Btn to="/work" variant="outline-light">
              See Our Work
            </Btn>
          </div>
          <ul className="mt-10 flex flex-col gap-2.5 text-sm text-white/80 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {promises.map((p) => (
              <li key={p} className="flex gap-2">
                <Check className="text-accent-soft" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Latest project, framed like a page in a browser. The capture is
            full-page, so hovering scrolls through the whole site. */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <a href={featured.url} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Visit the ${featured.name} website`}>
            <BrowserFrame image={featured.image} alt={`${featured.name} website designed by UPWRD`} url={featured.url} aspect="aspect-[4/5]" sizes="440px" />
          </a>
          <div className="absolute -bottom-6 -left-8 rounded-xl bg-white px-5 py-4 text-ink shadow-xl shadow-black/30">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent">Latest project</p>
            <p className="mt-1 font-semibold">{featured.name}</p>
            <p className="text-[13px] text-ink/60">{featured.category}</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
