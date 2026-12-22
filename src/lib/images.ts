// Display-size WebP versions live under /images/thumbs/, mirroring the
// original path: /images/design/x.jpg -> /images/thumbs/design/x-720.webp.
// They're generated from the originals (which stay for lightboxes and
// sharing), so regenerate them when adding or replacing an image.
export function thumb(src: string, width: number) {
  return src.replace(/^\/images\//, '/images/thumbs/').replace(/\.jpe?g$/i, `-${width}.webp`)
}

/** srcSet for full-page screenshots, available at 800 and 1200 wide. */
export function screenshotSrcSet(src: string) {
  return `${thumb(src, 800)} 800w, ${thumb(src, 1200)} 1200w`
}

// Photos and client-site crops are stored as <base>-800.webp and
// <base>-1600.webp, e.g. /images/stock/sketch-800.webp.
export const photo = (name: string) => `/images/stock/${name}`
export const workShot = (name: string) => `/images/work/${name}`

export function photoSrc(base: string) {
  return { src: `${base}-800.webp`, srcSet: `${base}-800.webp 800w, ${base}-1600.webp 1600w` }
}
