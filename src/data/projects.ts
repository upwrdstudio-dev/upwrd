import type { PicId, RowItem } from '../components/Pic'

export type Project = {
  name: string
  what: string
  desc: string
  /** Shorter version for the home page. */
  short?: string
  /** Whole-page captures that move inside their frames on the home page. */
  long?: PicId
  tall?: PicId
  /** Where in the long picture the home page starts, as a share of its height. */
  from?: number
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
    what: 'a Chinese restaurant in TTDI',
    short: 'The whole à la carte menu is on the site, with photos, prices and the names in Chinese and English. You can book a private room there too.',
    from: 0.543,
    long: 'chihao-long',
    tall: 'chihao-tall',
    desc: 'The full à la carte menu is on the site, with photos, prices and the dish names in Chinese and English, so nobody has to zoom into a PDF. Each private room has its own photo and seat count, and you can book one from the page.',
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
    what: 'a steakhouse and wine bar in TTDI',
    short: 'Mostly photos: the steaks, the dining room and the band. The reservation button is never far away.',
    from: 0.33,
    long: 'brick-long',
    tall: 'brick-tall',
    desc: 'We used a lot of photos here, of the steaks, the dining room and the band. The chef has his own section, then the menu and the live music. There are reservation buttons all the way down.',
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
    what: 'a trust company',
    short: 'Wills and trusts, explained for people who have never had to deal with them. It’s in English, Malay and Chinese.',
    from: 0.345,
    long: 'virtue-long',
    tall: 'virtue-tall',
    desc: 'Wills, trusts and estate planning, explained for people who have never had to deal with them. The site is in English, Malay and Chinese. It answers the first questions most families have and takes enquiries through a form.',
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
    what: 'a seafood restaurant in TTDI',
    desc: 'Bright orange, with crab everywhere and the booking form right at the top.',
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
