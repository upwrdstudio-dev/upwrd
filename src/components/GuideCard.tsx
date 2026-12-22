import { Link } from 'react-router-dom'
import type { GuideMeta } from '../data/guideMeta'
import { fallbackGuideImage, guideImages } from '../data/pageImages'
import { Photo, ArrowRight } from './ui'

export default function GuideCard({ guide, as: H = 'h3' }: { guide: GuideMeta; as?: 'h2' | 'h3' }) {
  const img = guideImages[guide.slug] ?? fallbackGuideImage
  return (
    <article className="h-full">
      <Link to={`/guides/${guide.slug}`} className="group flex h-full flex-col">
        <div className="aspect-[16/10] overflow-hidden rounded-xl bg-ink/5">
          <Photo base={img.base} alt="" sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
        </div>
        <p className="mt-5 text-[12px] font-medium uppercase tracking-[0.12em] text-accent">{guide.readMins} min read</p>
        <H className="mt-2 text-lg font-semibold leading-snug transition-colors group-hover:text-accent">{guide.title}</H>
        <p className="mt-2 flex-1 text-sm leading-[1.75] text-ink/65">{guide.summary}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
          Read guide <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </article>
  )
}
