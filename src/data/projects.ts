import type { PicId, RowItem } from '../components/Pic'

export type Project = {
  name: string
  what: string
  desc: string
  /** Shorter version for the home page. */
  short?: string
  /** Panel colour, taken from the client's own site. */
  color: string
  /** The colour is pale enough for dark text. */
  light?: boolean
  /** Whole-page captures that scroll inside the home page panels. */
  long?: PicId
  tall?: PicId
  /** Live site or concept page. Left out when the site is offline. */
  url?: string
  /** Shown instead of the link. */
  note?: string
  /** First screen of the site. */
  cover: PicId
  /** Picture rows on the Work page (see PicRow for how groups work). */
  rows: RowItem[][][]
}

// The phone captures are long; show roughly one and a half screens of them.
const PHONE = 0.4

export const projects: Project[] = [
  {
    name: 'Chi Hao 吃好',
    what: 'Chinese restaurant, TTDI',
    short: 'The whole à la carte menu is on the site, with photos, prices and Chinese and English names. You can reserve a private room from the page.',
    color: '#E2CFA9',
    light: true,
    long: 'chihao-long',
    tall: 'chihao-tall',
    desc: 'The full à la carte menu is on the site itself, with photos, prices and the dish names in Chinese and English, so nobody has to pinch and zoom a PDF. The private rooms each have their own photo and seat count, and you can reserve one from the page.',
    url: 'https://www.chihao.my/',
    cover: 'chihao-home',
    rows: [
      [
        [{ id: 'chihao-menu', alt: 'Menu page of the Chi Hao website with photos of roast duck, snapper and black pepper crab' }],
        [{ id: 'chihao-phone', alt: 'Chi Hao website on a phone', ratio: PHONE }],
      ],
      [
        [{ id: 'chihao-home', alt: 'First screen of the Chi Hao website' }],
        [{ id: 'chihao-rooms', alt: 'Private dining rooms on the Chi Hao website' }],
      ],
    ],
  },
  {
    name: 'The Brick by Justwine',
    what: 'Steakhouse and wine bar, TTDI',
    short: 'People pick a steakhouse with their eyes, so the photos do most of the work: the grill, the dining room, the band.',
    color: '#7C0A0C',
    long: 'brick-long',
    tall: 'brick-tall',
    desc: 'People pick a steakhouse with their eyes, so the photos do most of the work: the grill, the dining room, the band. Then come the menu and the live music, with reservation buttons all the way down.',
    url: 'https://thebrickjw.my/',
    cover: 'brick-home',
    rows: [
      [
        [{ id: 'brick-phone', alt: 'The Brick website on a phone', ratio: PHONE }],
        [{ id: 'brick-inside', alt: 'Food and event photos on The Brick website' }],
      ],
      [
        [{ id: 'brick-chef', alt: 'Section about the chef on The Brick website' }],
        [{ id: 'brick-menu', alt: 'Menu and live music sections on The Brick website' }],
      ],
    ],
  },
  {
    name: 'Virtue Trustee',
    what: 'Trust company',
    short: 'Wills and trusts, explained for people who have never had to think about them. In English, Malay and Chinese.',
    color: '#D09A4E',
    light: true,
    long: 'virtue-long',
    tall: 'virtue-tall',
    desc: 'Wills, trusts and estate planning, explained for people who have never had to think about them. The site is in English, Malay and Chinese, answers the first questions most families have, and takes enquiries through a form.',
    url: 'https://virtuetrustee.my/',
    cover: 'virtue-home',
    rows: [
      [
        [{ id: 'virtue-about', alt: 'About section of the Virtue Trustee website with a family portrait' }],
        [{ id: 'virtue-services', alt: 'Services and questions on the Virtue Trustee website' }],
      ],
    ],
  },
  {
    name: 'Crazy Crabs',
    what: 'Seafood restaurant, TTDI',
    color: '#FF6A1A',
    light: true,
    desc: 'A loud, orange, crab-first site with the booking form on the opening screen, right beside the food.',
    note: 'This website is no longer online. These are our own screenshots.',
    cover: 'crabs-home',
    rows: [
      [
        [{ id: 'crabs-home', alt: 'First screen of the Crazy Crabs website with a table booking form' }],
        [{ id: 'crabs-menu', alt: 'Crab menu on the Crazy Crabs website' }],
      ],
    ],
  },
]
