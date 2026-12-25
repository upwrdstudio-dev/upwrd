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
    home/            homepage sections: Hero, Services (prices), Print, Built, Process, Questions
    Pic.tsx          every picture of our work, and PicRow (a row of pictures at equal height)
    ui.tsx           Container, Title, Btn, ArrowLink, TextLink, QA
    PageHeader.tsx   dark top of the inner pages, and Room, the picture behind every dark section
    GuideList.tsx    guides as cards
    Nav.tsx          top bar and mobile menu
    Footer.tsx       contact section with the form, then the footer
  lib/
    gallery.ts       the 3D room on the home page, drawn by one WebGL2 shader. No library
  data/
    pageMeta.json    title, description and link preview of every page. The sitemap is made from it
    servicePages.ts  the service pages, one entry each
    projects.ts      client websites and the picture rows on the Work page
    designItems.ts   packaging, posters and banners
    prices.ts        price list
    faqs.ts          homepage questions
    images.json      size of each picture and the widths saved
    site.ts          email, WhatsApp, social links, site URL
  concepts/          four sample sites for made-up businesses, at /concepts/<name>. Linked from the bottom of the Work page (data/samples.ts)
  pages/             Home, Work, Design, About, Services, Guides, 404
public/images/work/  pictures, as <id>-<width>.webp
public/images/gallery/  the client sites shown in the 3D room, and still pictures of the room
public/images/design/  older JPEG copies of the design work, kept so existing links still open
public/fonts/        UPWRD Sans, a trimmed copy of Mona Sans (its licence is in the README there)
public/og/           link previews (1200×630) shown on WhatsApp, Facebook and so on
public/brand/        logo files and app icon
```

## Adding a picture

1. Save it as WebP at up to four widths (480, 960, 1600, 2400) in `public/images/work/`, named `<id>-<width>.webp`.
   Capture websites at 1440 wide and 2x, phones at 390 wide and 2x.
2. Add its original size and the widths to `src/data/images.json`.
3. Use the id in `projects.ts`, `designItems.ts` or a page.

If a client's website goes offline, remove its `url` in `projects.ts` and add a `note` instead.

## The 3D room

`Hero.tsx` is one tall section whose contents stay in place while you scroll. The scroll position moves the camera past
three client sites to a blank white screen, which fills the window and becomes the white page.

- `STOPS` in `Hero.tsx` sets where the camera pauses, in screens scrolled. `SCREENS` in `gallery.ts` sets where the sites stand.
- To swap a site, replace `<name>-1280.webp` and `<name>-720.webp` in `public/images/gallery/` with a full-page capture of the same shape, and update `cases` in `Hero.tsx`.
- The still pictures show first, and the room loads over them. If you move the sites, take new stills.
- It draws fewer pixels on slow computers. People who ask for less movement, and browsers without WebGL2, get a plain version with pictures.

## Style

- Type: UPWRD Sans for everything. Big headings use the wide cut (`.display`), small ones `.display-sm`.
- Colour: near-black `#08080A` rooms and white pages, `#0C0C0F` text, `#F2F2F0` cards. Logo blue `#2450F0` for buttons, prices and links.
- Rounded cards and pill buttons. One main button (`Btn`) and one link style with an arrow (`ArrowLink`).
- Movement: the walk through the room, two rows of designs that slide with the scroll, and the steps lighting up. Nothing plays by itself except the slow scroll of the sites at the entrance.
- Pictures are always real work. No stock photos.
- Copy is plain and specific: no slogans, no em dashes.
