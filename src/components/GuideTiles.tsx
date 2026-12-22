import { Link } from 'react-router-dom'
import type { GuideMeta } from '../data/guideMeta'

/** Guides as blocks with large titles. `lead` makes the first one wider and blue. */
export default function GuideTiles({ guides, as: H = 'h3', lead = false }: { guides: GuideMeta[]; as?: 'h2' | 'h3'; lead?: boolean }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 md:gap-5 ${guides.length === 3 ? 'lg:grid-cols-3' : 'xl:grid-cols-4'}`}>
      {guides.map((g, i) => {
        const wide = lead && i === 0
        return (
          <li key={g.slug} className={wide ? 'sm:col-span-2' : undefined}>
            <Link
              to={`/guides/${g.slug}`}
              className={`flex h-full min-h-[240px] flex-col justify-between gap-10 rounded-[24px] p-6 transition-colors duration-300 md:min-h-[320px] md:p-8 ${
                wide ? 'bg-accent text-white hover:bg-ink' : 'bg-paper hover:bg-accent hover:text-white'
              }`}
            >
              <H className={`text-balance font-semibold tracking-[-0.035em] ${wide ? 'text-[32px] leading-[1.02] md:text-[52px]' : 'text-[26px] leading-[1.08] md:text-[30px]'}`}>{g.title}</H>
              <p className="text-[17px] opacity-75">{g.readMins} minute read</p>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
