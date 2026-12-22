# UPWRD Studio — Website

Built with React + TypeScript + Tailwind CSS (Vite), with light fade-in animations from Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder — upload that to any static host
(Vercel, Netlify, Cloudflare Pages, or your own server).

## Structure

```
src/
  components/
    home/            — homepage sections (Hero, Services, Work, Pricing, FAQ…)
    ui.tsx           — shared pieces: Container, Photo, Eyebrow, SectionTitle, Btn
    PageBanner.tsx   — photo banner at the top of inner pages
    Nav.tsx          — top bar (transparent over banners, white on scroll) + mobile menu
    Footer.tsx       — free-website-check form band + footer
  data/
    projects.ts      — client websites (screenshots, cover and detail crops)
    concepts.ts      — concept sites
    designItems.ts   — design portfolio images
    pageImages.ts    — banner/card photos for service pages and guides
    site.ts          — email, WhatsApp, Instagram, site URL
  pages/             — Home, Work, Design, About, Services, Guides, 404
public/images/
  stock/             — photos (Unsplash, free licence) as <name>-800.webp / -1600.webp
  work/              — crops of client websites as <name>-800.webp / -1600.webp
public/brand/        — logo files (SVG), app icon, social share image
```

## Editing content

- **Portfolio projects:** edit `src/data/projects.ts` (screenshots go in `public/images/`)
- **Photos:** add <name>-800.webp and <name>-1600.webp to public/images/stock/, then use photo('<name>')
- **Design work:** edit `src/data/designItems.ts` (images go in `public/images/design/`)
- **Contact details:** edit `src/data/site.ts`
- **Services / pricing / FAQ copy:** the arrays at the top of each file in `src/components/home/`

## Brand

- Colours: Ink `#111111`, Sand `#F6F4EF` (alternate sections), Blue `#2B5BFF` (accent, from the logo)
- Type: Poppins (headings & body)
- Style: full-width photo banners with a dark overlay, small blue eyebrow labels, two-tone headings, pill buttons
- Logo files: `public/brand/` — `upwrd-logo.svg` (for light backgrounds), `upwrd-logo-white.svg` (dark),
  `upwrd-mark.svg` / `upwrd-mark-white.svg` (symbol only), `upwrd-app-icon.png` (profile pictures, app icon)
