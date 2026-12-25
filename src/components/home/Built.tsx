import { useEffect, useState } from 'react'
import { ArrowLink, Container, Title } from '../ui'
import { Room } from '../PageHeader'

/** Seconds until the first words of the first page appeared, on this device. */
function useFirstPaint() {
  const [seconds, setSeconds] = useState<number>()
  useEffect(() => {
    const read = () => {
      const paint = performance.getEntriesByName('first-contentful-paint')[0]
      if (paint) setSeconds(paint.startTime / 1000)
      return !!paint
    }
    if (read()) return
    const late = setTimeout(read, 3000)
    return () => clearTimeout(late)
  }, [])
  return seconds
}

const cards = [
  {
    title: 'Coded from scratch',
    body: 'We use React and Tailwind CSS, not a ready-made theme, so the website looks like your business. Online stores run on WordPress, where you manage the products yourself.',
    link: { to: '/guides/wordpress-vs-wix-vs-custom', label: 'Custom code, WordPress or Wix' },
  },
  {
    title: 'Set up for Google',
    body: 'Page titles, descriptions, a sitemap and your Google Business Profile, so people nearby can find you on Search and Maps.',
    link: { to: '/guides/google-business-profile-malaysia', label: 'Getting on Google Maps' },
  },
  {
    title: 'It belongs to you',
    body: 'The domain is in your name. Once the project is paid for, the website is yours, with all the files and logins.',
    link: { to: '/services/website-development-malaysia', label: 'What’s included' },
  },
]

export default function Built() {
  const seconds = useFirstPaint()
  // A slow connection says more about the connection than about the page.
  const show = seconds !== undefined && seconds < 3

  return (
    <section className="pt-24 md:pt-40">
      <Container>
        <Title className="max-w-[13em]">Fast, made for you, and yours to keep</Title>
        <div className="mt-10 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-3">
          <div className="relative isolate overflow-hidden rounded-card bg-night p-7 text-white md:p-12 lg:col-span-3">
            <Room door lazy className="inset-0 -z-10" />
            <p className="display text-[clamp(84px,25vw,120px)] tabular-nums lg:text-[clamp(140px,15vw,250px)]">
              {show ? seconds.toFixed(1) : 'Fast'}
              {show && <span className="ml-[.12em] text-[.32em] tracking-[-0.02em]">seconds</span>}
            </p>
            <p className="mt-4 max-w-[27em] text-pretty text-white/80 md:mt-6 md:text-[21px]">
              {show
                ? 'That’s how long the first words of this website took to reach your screen just now. The 3D room loads after them. We build yours to open fast too, because people leave a slow page before they’ve read anything.'
                : 'This website shows its words and pictures first and loads the 3D room after. We build yours to open fast too, because people leave a slow page before they’ve read anything.'}
            </p>
          </div>
          {cards.map((c) => (
            <div key={c.title} className="flex flex-col rounded-card bg-fog p-7 md:p-9">
              <h3 className="display-sm text-[23px] md:text-[26px]">{c.title}</h3>
              <p className="mt-3 text-pretty text-ink/70">{c.body}</p>
              <ArrowLink to={c.link.to} className="mt-auto pt-7 text-accent">
                {c.link.label}
              </ArrowLink>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
