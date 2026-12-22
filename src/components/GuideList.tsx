import { Link } from 'react-router-dom'
import type { GuideMeta } from '../data/guideMeta'

/** Guides as a plain list of titles. `full` adds the summaries. */
export default function GuideList({ guides, full = false, as: H = 'h3' }: { guides: GuideMeta[]; full?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <ul className="border-t border-ink/15">
      {guides.map((g) => (
        <li key={g.slug} className="border-b border-ink/15">
          <Link to={`/guides/${g.slug}`} className={`group grid gap-x-6 gap-y-2 ${full ? 'py-6 md:grid-cols-12 md:py-7' : 'py-4'}`}>
            <H className={`font-medium leading-snug group-hover:text-accent ${full ? 'text-[20px] tracking-[-0.01em] md:col-span-5 md:text-[22px]' : 'text-[17px]'}`}>{g.title}</H>
            {full && <p className="max-w-xl text-[16px] leading-relaxed text-ink/75 md:col-span-6">{g.summary}</p>}
            {full && <p className="text-[15px] text-ink/60 md:col-span-1 md:text-right">{g.readMins} min</p>}
          </Link>
        </li>
      ))}
    </ul>
  )
}
