import { Link } from 'react-router-dom'
import { Arrow } from './ui'
import type { GuideMeta } from '../data/guideMeta'

/** Guides as cards. `stacked` is one narrow column, for the side of a page. */
export default function GuideList({ guides, stacked = false, as: H = 'h3' }: { guides: GuideMeta[]; stacked?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <ul className={stacked ? 'space-y-2.5' : 'grid gap-4 sm:grid-cols-2 md:gap-5'}>
      {guides.map((g) => (
        <li key={g.slug}>
          <Link
            to={`/guides/${g.slug}`}
            className={`group flex h-full flex-col justify-between rounded-card bg-fog transition-colors duration-300 hover:bg-ink hover:text-white ${stacked ? 'gap-3 p-5' : 'gap-8 p-7 md:gap-12 md:p-9'}`}
          >
            <span>
              <H className={`text-pretty ${stacked ? 'text-[17px] font-medium leading-snug' : 'display-sm text-[22px] md:text-[27px]'}`}>{g.title}</H>
              {!stacked && <span className="mt-3 block max-w-[34em] text-pretty text-ink/70 transition-colors duration-300 group-hover:text-white/75">{g.summary}</span>}
            </span>
            {!stacked && <Arrow className="h-5 w-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-2" />}
          </Link>
        </li>
      ))}
    </ul>
  )
}
