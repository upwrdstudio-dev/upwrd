// Display-size WebP versions live under /images/thumbs/, mirroring the
// original path: /images/design/x.jpg -> /images/thumbs/design/x-720.webp.
// They're generated from the originals (which stay for lightboxes and
// sharing), so regenerate them when adding or replacing an image.
export function thumb(src: string, width: number) {
  return src.replace(/^\/images\//, '/images/thumbs/').replace(/\.jpe?g$/i, `-${width}.webp`)
}

// Screenshots of our own sites, captured from the live pages and stored as
// /images/shots/<name>-<kind>-<width>.webp:
//   desktop  first screen at 1440×900       → 960, 1440
//   mobile   first screen at 390×844 (2x)   → 390, 780
//   detail-N a 1440×900 section close-up    → 800, 1440
export type ShotKind = 'desktop' | 'mobile' | `detail-${number}`

const widths = (kind: ShotKind) =>
  kind === 'desktop' ? [960, 1440] : kind === 'mobile' ? [390, 780] : [800, 1440]

export function shotSrc(name: string, kind: ShotKind) {
  const ws = widths(kind)
  const url = (w: number) => `/images/shots/${name}-${kind}-${w}.webp`
  return { src: url(ws[0]), srcSet: ws.map((w) => `${url(w)} ${w}w`).join(', ') }
}
