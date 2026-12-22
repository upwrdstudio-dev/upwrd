import { Container, Eyebrow, Photo } from '../ui'
import Reveal from '../Reveal'
import { photo } from '../../lib/images'

const steps = [
  {
    n: '01',
    title: ['Discover &', 'Plan'],
    desc: 'We look at your website, social presence and branding to find where you’re losing customers, then agree a clear scope and fixed quote.',
    points: ['Business & customer audit', 'Fixed quote'],
  },
  {
    n: '02',
    title: ['Design &', 'Build'],
    desc: 'Your website and design are made together, starting with what brings in customers first. Three rounds of revisions included.',
    points: ['Design & development', 'Copywriting'],
  },
  {
    n: '03',
    title: ['Launch &', 'Grow'],
    desc: 'We launch, set up Google and WhatsApp, and stay on for updates and monthly design, so it keeps working after launch.',
    points: ['Launch & Google setup', 'Ongoing support'],
  },
]

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <Photo base={photo('dark-desk')} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/80" aria-hidden="true" />

      <Container className="relative">
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <Reveal>
            <Eyebrow tone="dark">How it works</Eyebrow>
            <h2 className="mt-4 text-balance text-[28px] font-semibold leading-[1.25] md:text-[38px]">
              A clear process, <span className="text-accent-soft">from first chat to launch.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:pt-9">
            <p className="text-[15px] leading-[1.85] text-white/75">
              No jargon and no surprises. You always know what’s happening next and what it costs. A landing page takes about
              a week; a full business website, three to four weeks.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <p className="num-outline-light text-[64px] font-medium leading-none" aria-hidden="true">
                {s.n}.
              </p>
              <h3 className="mt-4 text-xl">
                {s.title[0]} <span className="font-semibold text-accent-soft">{s.title[1]}</span>
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-white/70">{s.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li key={p} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/75">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
