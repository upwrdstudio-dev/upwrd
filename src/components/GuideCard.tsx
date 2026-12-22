import { Link } from 'react-router-dom'
import type { GuideMeta } from '../data/guideMeta'
import { ArrowRight } from './ui'

// Text-first guide card: the title does the work, no stock photo.
export default function GuideCard({
  guide,
  as: H = 'h3',
  tone = 'white',
}: {
  guide: GuideMeta
  as?: 'h2' | 'h3'
  tone?: 'white' | 'stone'
}) {
  return (
    <article className="h-full">
      <Link
        to={`/guides/${guide.slug}`}
        className={`group flex h-full min-h-[260px] flex-col rounded-[22px] p-7 transition-colors md:p-8 ${
          tone === 'white' ? 'bg-white hover:bg-white/70' : 'bg-stone hover:bg-stone-dark'
        }`}
      >
        <p className="text-[14px] text-ink/45">{guide.readMins} min read</p>
        <H className="mt-6 text-balance font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] md:text-[24px]">{guide.title}</H>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/55">{guide.summary}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium">
          Read guide <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </article>
  )
}
