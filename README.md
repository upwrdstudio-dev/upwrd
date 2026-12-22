# UPWRD Studio website

React, TypeScript and Tailwind CSS, built with Vite. Pushing to `main` deploys to https://upwrdstudio.com through Cloudflare.

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173. `npm run build` writes the finished site to `dist/` and prerenders every page.

## Structure

```
src/
  components/
    home/            homepage sections: Hero, Websites, Print, Prices, Working, Questions
    Pic.tsx          every picture of our work, and PicRow (a row of pictures at equal height)
    ui.tsx           Container, Title, Split, Btn, TextLink, QA
    PageHeader.tsx   breadcrumbs, title and intro on inner pages
    Nav.tsx          top bar and mobile menu
    Footer.tsx       contact section with the form, then the footer
  data/
    projects.ts      client websites and the picture rows on the Work page
    concepts.ts      practice sites for made-up businesses
    designItems.ts   packaging, posters and banners
    prices.ts        price list
    faqs.ts          homepage questions
    images.json      size of each picture and the widths saved
    site.ts          email, WhatsApp, social links, site URL
  pages/             Home, Work, Design, About, Services, Guides, 404
public/images/work/  pictures, as <id>-<width>.webp
public/images/design/  older JPEG copies of the design work, kept so existing links still open
public/og/           link previews (1200×630) shown on WhatsApp, Facebook and so on
public/brand/        logo files and app icon
```

## Adding a picture

1. Save it as WebP at up to four widths (480, 960, 1600, 2400) in `public/images/work/`, named `<id>-<width>.webp`.
   Capture websites at 1440 wide and 2x, phones at 390 wide and 2x.
2. Add its original size and the widths to `src/data/images.json`.
3. Use the id in `projects.ts`, `designItems.ts` or a page.

If a client's website goes offline, remove its `url` in `projects.ts` and add a `note` instead.

## Style

- Type: Archivo for everything, headings slightly wide (`font-stretch: 108%`) to match the logo
- Colour: white, ink `#111111`, and logo blue `#2450F0` for links and the contact section
- Square corners, no shadows, no fade-ins, no device frames. The colour comes from the work.
- Pictures are always real work. No stock photos.
- Copy is plain and specific: no slogans, no em dashes.
