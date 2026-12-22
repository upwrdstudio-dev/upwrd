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
    PageHeader.tsx   dark header on inner pages, with pictures across its lower edge
    GuideTiles.tsx   guides as blocks (GuideList.tsx is the plain list)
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
   Whole-page captures (`<id>-long` for desktop, `<id>-tall` for phone) scroll inside the home page panels.
2. Add its original size and the widths to `src/data/images.json`.
3. Use the id in `projects.ts`, `designItems.ts` or a page.

If a client's website goes offline, remove its `url` in `projects.ts` and add a `note` instead.

## Style

- Type: Geist, the same as the logo and the Instagram posts. Headings are large, semibold and tightly spaced.
- Colour: black `#0B0B0D`, white and logo blue `#2450F0`, plus one colour per client (`color` in `projects.ts`)
- Rounded corners, full-width blocks of colour, pictures large and overlapping
- Movement: work drifts upwards in the hero, and client sites scroll inside their panels (`src/lib/useScrub.ts`). Text doesn't fade in.
- Pictures are always real work. No stock photos.
- Copy is plain and specific: no slogans, no em dashes.
