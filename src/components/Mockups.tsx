import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { shotSrc, type ShotKind } from '../lib/images'
import type { Project } from '../data/projects'
import { ArrowUpRight } from './ui'

// Real screenshots of our sites, shown in simple device frames on a soft
// panel tinted from each site's palette. These are the site's main pictures.

type ShotProps = {
  name: string
  kind: ShotKind
  alt: string
  sizes: string
  eager?: boolean
  className?: string
}

export function Shot({ name, kind, alt, sizes, eager = false, className = '' }: ShotProps) {
  const { src, srcSet } = shotSrc(name, kind)
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  )
}

const hostOf = (url?: string) => (url && /^https?:/.test(url) ? url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : undefined)

export function BrowserWindow({
  name,
  kind = 'desktop',
  alt,
  url,
  sizes,
  eager,
  className = '',
}: { url?: string } & Omit<ShotProps, 'kind'> & { kind?: ShotKind }) {
  const host = hostOf(url)
  return (
    <div className={`overflow-hidden rounded-[8px] bg-white shadow-[0_24px_50px_-18px_rgba(12,12,13,0.35),0_0_0_1px_rgba(12,12,13,0.06)] md:rounded-[10px] ${className}`}>
      <div className="relative flex h-[18px] items-center gap-[4px] border-b border-black/[0.06] bg-[#F6F6F4] px-2.5 md:h-[26px] md:gap-[5px] md:px-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[5px] w-[5px] rounded-full bg-black/15 md:h-[7px] md:w-[7px]" />
        ))}
        {host && (
          <span className="absolute left-1/2 hidden -translate-x-1/2 rounded-[4px] bg-black/[0.05] px-3 py-[2px] text-[10px] leading-none text-ink/45 md:block">
            {host}
          </span>
        )}
      </div>
      <Shot name={name} kind={kind} alt={alt} sizes={sizes} eager={eager} className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  )
}

export function Phone({ name, alt, sizes, eager, className = '' }: Omit<ShotProps, 'kind'>) {
  return (
    <div className={`rounded-[14%/6.4%] bg-[#141414] p-[3.2%] shadow-[0_30px_60px_-20px_rgba(12,12,13,0.45)] ${className}`}>
      <Shot name={name} kind="mobile" alt={alt} sizes={sizes} eager={eager} className="block aspect-[390/844] w-full rounded-[11%/5.1%] object-cover object-top" />
    </div>
  )
}

export type ShowcaseLayout = 'standard' | 'wide' | 'phone' | 'browser'

const panelAspect: Record<ShowcaseLayout, string> = {
  standard: 'aspect-[5/4]',
  wide: 'aspect-[4/3] md:aspect-[16/9]',
  phone: 'aspect-[4/5]',
  browser: 'aspect-[4/3]',
}

/**
 * A project's screenshots arranged on its tinted panel.
 * `sizes` is the panel's rendered width (e.g. "50vw"); device sizes are derived from it.
 */
export function Showcase({
  project: p,
  layout = 'standard',
  panelWidth = '50vw',
  eager = false,
  className = '',
}: {
  project: Project
  layout?: ShowcaseLayout
  panelWidth?: string
  eager?: boolean
  className?: string
}) {
  const desktopAlt = `${p.name} website on a laptop screen`
  const phoneAlt = `${p.name} website on a phone`
  const lift = 'transition-transform duration-700 ease-out-expo group-hover:-translate-y-1.5'
  // panelWidth is a sizes-style list ("(min-width: 1024px) 46vw, 92vw");
  // scale each length by the device's share of the panel.
  const frac = (f: number) =>
    panelWidth
      .split(',')
      .map((part) => {
        const t = part.trim()
        const i = t.lastIndexOf(' ')
        return i > 0 ? `${t.slice(0, i)} calc(${t.slice(i + 1)} * ${f})` : `calc(${t} * ${f})`
      })
      .join(', ')

  let content: ReactNode
  if (layout === 'phone' && p.mobile) {
    content = (
      <div className={`absolute left-1/2 top-[11%] w-[62%] -translate-x-1/2`}>
        <Phone name={p.shot} alt={phoneAlt} sizes={frac(0.62)} eager={eager} className={lift} />
      </div>
    )
  } else if (layout === 'browser' || (layout === 'phone' && !p.mobile)) {
    content = (
      <div className="absolute inset-0 grid place-items-center">
        <BrowserWindow name={p.shot} alt={desktopAlt} url={p.url} sizes={frac(0.84)} eager={eager} className={`w-[84%] ${lift}`} />
      </div>
    )
  } else {
    const wide = layout === 'wide'
    content = (
      <>
        <div className={`absolute ${wide ? 'left-[6%] top-[12%] w-[80%] md:top-[13%] md:w-[64%]' : 'left-[7%] top-[16%] w-[76%]'}`}>
          <BrowserWindow name={p.shot} alt={desktopAlt} url={p.url} sizes={frac(wide ? 0.8 : 0.76)} eager={eager} className={lift} />
        </div>
        {p.mobile ? (
          <div className={`absolute ${wide ? 'bottom-[8%] right-[7%] w-[24%] md:bottom-[9%] md:right-[9%] md:w-[17%]' : 'bottom-[8%] right-[7%] w-[21%]'}`}>
            <Phone name={p.shot} alt={phoneAlt} sizes={frac(0.24)} eager={eager} className={`${lift} delay-75`} />
          </div>
        ) : (
          p.details?.[0] && (
            <div className={`absolute ${wide ? 'bottom-[8%] right-[6%] w-[44%] md:w-[36%]' : 'bottom-[8%] right-[6%] w-[44%]'}`}>
              <BrowserWindow name={p.shot} kind={p.details[0].kind} alt={p.details[0].alt} sizes={frac(0.44)} className={`${lift} delay-75`} />
            </div>
          )
        )}
      </>
    )
  }

  return (
    <div className={`relative overflow-hidden rounded-[18px] md:rounded-[22px] ${panelAspect[layout]} ${className}`} style={{ backgroundColor: p.tint }}>
      {content}
    </div>
  )
}

/** Showcase plus name and category underneath; links to the live site or concept. */
export function ProjectTile({
  project: p,
  layout = 'standard',
  panelWidth,
  eager,
  as: H = 'h3',
  tone = 'light',
}: {
  project: Project
  layout?: ShowcaseLayout
  panelWidth?: string
  eager?: boolean
  as?: 'h2' | 'h3'
  tone?: 'light' | 'dark'
}) {
  const body = (
    <>
      <Showcase project={p} layout={layout} panelWidth={panelWidth} eager={eager} />
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <H className="font-display text-[21px] font-semibold tracking-[-0.02em] md:text-[23px]">{p.name}</H>
          <p className={`mt-1 text-[15px] ${tone === 'dark' ? 'text-white/55' : 'text-ink/55'}`}>{p.category}</p>
        </div>
        {p.url && (
          <span
            className={`mt-1 inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium transition-colors ${
              tone === 'dark' ? 'text-white/70 group-hover:text-white' : 'text-ink/60 group-hover:text-ink'
            }`}
          >
            {p.concept ? 'Explore' : 'Visit site'}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  )

  if (!p.url) return <div className="group">{body}</div>
  if (p.url.startsWith('/'))
    return (
      <Link to={p.url} className="group block">
        {body}
      </Link>
    )
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
      {body}
    </a>
  )
}
