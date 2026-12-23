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
    ui.tsx           Container, Title, Btn, TextLink, QA
    PageHeader.tsx   top of the inner pages: the empty stone wall, with pictures across its lower edge
    GuideList.tsx    guides as a list, with or without summaries
    Nav.tsx          top bar and mobile menu
    Footer.tsx       contact section with the form, then the footer
  data/
    projects.ts      client websites and the picture rows on the Work page
    designItems.ts   packaging, posters and banners
    prices.ts        price list
    faqs.ts          homepage questions
    images.json      size of each picture and the widths saved
    site.ts          email, WhatsApp, social links, site URL
  concepts/          three practice sites for made-up businesses. Still online at /concepts/<name>, but nothing links to them
  pages/             Home, Work, Design, About, Services, Guides, 404
public/images/work/  pictures, as <id>-<width>.webp
public/images/scene/ 3D pictures of our work on the stone wall: hero, hero-phone, print, and the empty wall
public/video/        the moving hero, for desktop and phone; starts and ends on the still
public/images/design/  older JPEG copies of the design work, kept so existing links still open
public/og/           link previews (1200×630) shown on WhatsApp, Facebook and so on
public/brand/        logo files and app icon
```

## Adding a picture

1. Save it as WebP at up to four widths (480, 960, 1600, 2400) in `public/images/work/`, named `<id>-<width>.webp`.
   Capture websites at 1440 wide and 2x, phones at 390 wide and 2x.
   Whole-page captures (`<id>-long` for desktop, `<id>-tall` for phone) scroll inside their frames on the home page.
   `from` in `projects.ts` is where the desktop one starts.
2. Add its original size and the widths to `src/data/images.json`.
3. Use the id in `projects.ts`, `designItems.ts` or a page.

If a client's website goes offline, remove its `url` in `projects.ts` and add a `note` instead.

## Style

- Type: Jost for everything. Headings are regular weight, small headings and names are medium.
- Colour: white pages, the sunlit stone wall at the top and in the contact section, warm black `#1B1714` text. Logo blue `#2450F0` is for buttons only.
- The wall is a real 3D scene, the same one as the Instagram posts. The Blender scripts are in `D:/Projects/Upwrd/Instagram/_source/warm stone/`.
- One button (`Btn`). Every other link is underlined text.
- Square corners. No cards, pills, icons, accordions, numbered steps or small labels above headings.
- Movement: the hero film, and the client sites scrolling in their frames (`src/lib/useScrub.ts`). Nothing else.
- Pictures are always real work. No stock photos.
- Copy is plain and specific: no slogans, no em dashes.
