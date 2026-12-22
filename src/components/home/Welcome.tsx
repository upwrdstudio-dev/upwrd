import { Container, Eyebrow, Btn, Photo } from '../ui'
import Reveal from '../Reveal'
import { photo } from '../../lib/images'
import { whatsappLink } from '../../data/site'

// Concrete, checkable promises; these double as the page's trust signals.
const pillars = [
  { title: 'Founder-led', body: 'You talk directly to the person designing and building your website.' },
  { title: 'Fixed quote', body: '50% to begin, 50% on completion, three rounds of revisions included.' },
  { title: 'You own it', body: 'Your domain is in your name, and the website is yours once it’s paid.' },
  { title: 'Your language', body: 'English, Bahasa Malaysia, Mandarin and Cantonese, on WhatsApp or a call.' },
]

export default function Welcome() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative pb-12 pr-10 sm:pr-16">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl">
            <Photo base={photo('team-cafe')} alt="Small business owners talking through a website on a laptop" className="h-full w-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-2xl border-[6px] border-sand shadow-xl">
            <div className="aspect-square">
              <Photo base={photo('laptop-site')} alt="A business website open on a laptop" sizes="(min-width: 1024px) 25vw, 50vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="absolute left-5 top-5 rounded-xl bg-white px-5 py-4 shadow-lg">
            <p className="text-3xl font-semibold text-accent">2025</p>
            <p className="text-[13px] text-ink/60">Building websites since</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>Welcome to UPWRD Studio</Eyebrow>
          <h2 className="mt-4 text-balance text-[28px] font-semibold leading-[1.25] md:text-[38px]">
            We don’t just build websites. We solve <span className="text-accent">business problems.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-[1.85] text-ink/70">
            Most small businesses in Malaysia either don’t have a website, or have one that’s slow, outdated and hard to change,
            while their customers search for them on Google, Maps and Instagram every day. We fix that with a clear fixed price,
            a website that looks great on a phone, and a direct line to the person building it.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {pillars.map((p) => (
              <li key={p.title} className="border-l-2 border-accent pl-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-[1.75] text-ink/65">{p.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Btn to="/about">About Us</Btn>
            <Btn to={whatsappLink("Hi UPWRD! I'd like to chat about a website for my business.")} variant="outline">
              Chat on WhatsApp
            </Btn>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
