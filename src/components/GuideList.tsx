import { Link } from 'react-router-dom'
import type { GuideMeta } from '../data/guideMeta'

/** Guides as a list of titles. `full` adds the summaries, in two columns. */
export default function GuideList({ guides, full = false, as: H = 'h3' }: { guides: GuideMeta[]; full?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <ul className={full ? 'grid gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-14 lg:gap-x-20' : 'space-y-3.5'}>
      {guides.map((g) => (
        <li key={g.slug}>
          <Link to={`/guides/${g.slug}`} className="group block max-w-[34em]">
            <H className={`text-pretty decoration-1 underline-offset-[5px] group-hover:underline ${full ? 'text-[24px] font-medium leading-[1.25] md:text-[27px]' : 'text-[19px] leading-snug'}`}>{g.title}</H>
            {full && <p className="mt-2 text-pretty">{g.summary}</p>}
          </Link>
        </li>
      ))}
    </ul>
  )
}
