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
    ui.tsx           — shared pieces: Container, Kicker, Title, Btn, ArrowLink
    Mockups.tsx      — browser/phone frames and the tinted project panels (Showcase, ProjectTile)
    PageHeader.tsx   — breadcrumbs + big title at the top of inner pages
    Nav.tsx          — top bar + mobile menu
    Footer.tsx       — contact section with the free-website-check form + footer
  data/
    projects.ts      — client websites (screenshot set, panel tint, close-ups)
    concepts.ts      — concept sites
    designItems.ts   — design portfolio images
    site.ts          — email, WhatsApp, Instagram, site URL
  pages/             — Home, Work, Design, About, Services, Guides, 404
public/images/
  shots/             — screenshots of our sites: <name>-desktop-{960,1440}, -mobile-{390,780},
                       -detail-N-{800,1440} (all .webp)
  design/            — design portfolio originals (display copies in thumbs/design/)
public/brand/        — logo files (SVG), app icon, social share image
```

## Editing content

- **Portfolio projects:** edit `src/data/projects.ts`. Capture the live site at 1440×900 (desktop) and 390×844 at 2x (mobile),
  save them to `public/images/shots/` with the names above, and pick a soft `tint` from the site's palette
- **Design work:** edit `src/data/designItems.ts` (images go in `public/images/design/`)
- **Contact details:** edit `src/data/site.ts`
- **Services / pricing / FAQ copy:** the arrays at the top of each file in `src/components/home/`

## Brand

- Colours: Ink `#0C0C0D`, Stone `#F2F1EC` (alternate sections), Blue `#2B5BFF` (logo; small details only)
- Type: Inter Tight (headings), Inter (body)
- Style: premium and work-led. The pictures are our real work: client sites in browser and phone frames on
  tinted panels, plus design work. No stock photos of people.
- Logo files: `public/brand/` — `upwrd-logo.svg` (for light backgrounds), `upwrd-logo-white.svg` (dark),
  `upwrd-mark.svg` / `upwrd-mark-white.svg` (symbol only), `upwrd-app-icon.png` (profile pictures, app icon)
