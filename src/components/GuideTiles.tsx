import { Link } from 'react-router-dom'
import type { GuideMeta } from '../data/guideMeta'

/** Guides as quiet blocks. */
export default function GuideTiles({ guides, as: H = 'h3' }: { guides: GuideMeta[]; as?: 'h2' | 'h3' }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 md:gap-6 ${guides.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {guides.map((g) => (
        <li key={g.slug}>
          <Link to={`/guides/${g.slug}`} className="flex h-full min-h-[190px] flex-col justify-between gap-8 rounded-2xl bg-paper p-6 transition-colors duration-300 hover:bg-mist md:min-h-[230px] md:p-7">
            <H className="text-balance text-[21px] font-medium leading-[1.2] tracking-[-0.025em] md:text-[23px]">{g.title}</H>
            <p className="text-[16px] text-ink/60">{g.readMins} minute read</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
