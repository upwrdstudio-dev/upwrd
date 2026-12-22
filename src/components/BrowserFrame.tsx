import { screenshotSrcSet, thumb } from '../lib/images'

type BrowserFrameProps = {
  /** Full-page screenshot, e.g. /images/chihao.jpg (served as WebP thumbs). */
  image: string
  alt: string
  url?: string
  aspect?: string
  sizes?: string
}

// A screenshot in a simple browser window. The capture is full-page, so
// hovering (anywhere in a parent with the `group` class) slowly scrolls
// through the whole site.
export default function BrowserFrame({ image, alt, url, aspect = 'aspect-[4/3]', sizes = '(min-width: 1024px) 55vw, 100vw' }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-xl shadow-black/15 ring-1 ring-ink/5">
      <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" aria-hidden="true" />
        {url && <span className="ml-3 truncate text-[11px] text-ink/45">{url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>}
      </div>
      <div className={`relative overflow-hidden rounded-lg ${aspect}`}>
        <img
          loading="lazy"
          decoding="async"
          src={thumb(image, 800)}
          srcSet={screenshotSrcSet(image)}
          sizes={sizes}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position] duration-[7000ms] ease-in-out group-hover:object-bottom"
        />
      </div>
    </div>
  )
}
