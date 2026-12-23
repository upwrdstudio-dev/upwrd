import { Link } from 'react-router-dom'
import images from '../data/images.json'

// Every picture of our work goes through here. src/data/images.json lists
// each one with its size and the widths saved as
// /images/work/<id>-<width>.webp, so the browser downloads the right size and
// the space is reserved before it loads.

export type PicId = keyof typeof images
type Meta = { w: number; h: number; ws: number[] }

export const ratioOf = (id: PicId) => images[id].w / images[id].h

type PicProps = {
  id: PicId
  alt: string
  /** Rendered width, as in the img sizes attribute. */
  sizes: string
  eager?: boolean
  className?: string
}

export function Pic({ id, alt, sizes, eager = false, className = 'block h-auto w-full' }: PicProps) {
  const { w, h, ws } = images[id] as Meta
  const url = (x: number) => `/images/work/${id}-${x}.webp`
  return (
    <img
      src={url(ws.find((x) => x >= 900) ?? ws[ws.length - 1])}
      srcSet={ws.map((x) => `${url(x)} ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}

export type RowItem = {
  id: PicId
  alt: string
  caption?: string
  /** Where the picture links to: a page here or a live site. */
  to?: string
  /** Crop to this width/height ratio, keeping the top. */
  ratio?: number
}

const GAP = 20

/**
 * A row of pictures in their own proportions, all the same height. Pass groups
 * to say how the row breaks on a phone: each group becomes its own line there.
 */
export function PicRow({ groups, eager, className = '' }: { groups: RowItem[][]; eager?: boolean; className?: string }) {
  const r = (i: RowItem) => i.ratio ?? ratioOf(i.id)
  const sum = (g: RowItem[]) => g.reduce((n, i) => n + r(i), 0)
  const total = groups.reduce((n, g) => n + sum(g), 0)

  return (
    <div className={`flex flex-col gap-3 md:flex-row md:gap-5 ${className}`}>
      {groups.map((g) => (
        <div
          key={g[0].id}
          className="flex min-w-0 gap-3 md:gap-5 md:[flex:var(--grow)_1_var(--basis)]"
          style={{ '--grow': sum(g) * 100, '--basis': `${GAP * (g.length - 1)}px` } as React.CSSProperties}
        >
          {g.map((item) => {
            const share = (n: number) => `${Math.ceil((r(item) / n) * 96)}vw`
            const pic = (
              <span className="block overflow-hidden rounded-[12px] bg-fog md:rounded-[20px]" style={{ aspectRatio: r(item) }}>
                <Pic
                  id={item.id}
                  alt={item.alt}
                  eager={eager}
                  sizes={`(min-width: 768px) ${share(total)}, ${share(sum(g))}`}
                  className="block h-full w-full object-cover object-top"
                />
              </span>
            )
            return (
              <figure key={item.id} className="min-w-0" style={{ flex: `${r(item) * 100} 1 0%` }}>
                {item.to ? <PicLink to={item.to}>{pic}</PicLink> : pic}
                {item.caption && <figcaption className="mt-3 text-[15px] leading-snug text-ink/60">{item.caption}</figcaption>}
              </figure>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function PicLink({ to, children }: { to: string; children: React.ReactNode }) {
  const cls = 'block transition-transform duration-500 ease-out-expo hover:-translate-y-1.5'
  return to.startsWith('/') ? (
    <Link to={to} className={cls}>
      {children}
    </Link>
  ) : (
    <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  )
}
