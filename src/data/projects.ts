import type { ShotKind } from '../lib/images'

export type Project = {
  name: string
  category: string
  desc: string
  tags: string[]
  /** Live site (client work) or concept route. Omitted when there's no public link yet. */
  url?: string
  /** Screenshot set under /images/shots (see lib/images). */
  shot: string
  /** Whether a phone screenshot exists for this site. */
  mobile: boolean
  /** Section close-ups shown on the work page. */
  details?: { kind: ShotKind; alt: string }[]
  /** Soft background colour for the mockup panel, picked from the site's palette. */
  tint: string
  concept?: boolean
}

export const projects: Project[] = [
  {
    name: 'Chi Hao (吃好)',
    category: 'Chinese restaurant · TTDI',
    desc: 'A warm, bilingual site built around the restaurant’s own food photography, with the full menu, private dining rooms and WhatsApp reservations.',
    tags: ['Website', 'Bilingual', 'Reservations'],
    url: 'https://www.chihao.my/',
    shot: 'chihao',
    mobile: true,
    details: [
      { kind: 'detail-1', alt: 'Chi Hao website: signature dishes section' },
      { kind: 'detail-2', alt: 'Chi Hao website: private dining room section' },
    ],
    tint: '#E9DFCF',
  },
  {
    name: 'Justwine',
    category: 'The Brick · steakhouse & wine bar, TTDI',
    desc: 'A dark, moody site for a steakhouse and wine bar: a photo gallery, the menu, live music nights and a clear path to reservations.',
    tags: ['Website', 'Gallery', 'Reservations'],
    url: 'https://thebrickjw.my/',
    shot: 'justwine',
    mobile: true,
    details: [
      { kind: 'detail-1', alt: 'The Brick website: photo gallery section' },
      { kind: 'detail-2', alt: 'The Brick website: menu and live music sections' },
    ],
    tint: '#E9D3CE',
  },
  {
    name: 'Virtue Trustee Berhad',
    category: 'Corporate trust services',
    desc: 'A multilingual corporate site that explains trusts in plain words, with a full service breakdown, FAQs and an enquiry form.',
    tags: ['Corporate', 'Multilingual', 'Content'],
    url: 'https://virtuetrustee.my/',
    shot: 'virtue',
    mobile: true,
    details: [
      { kind: 'detail-1', alt: 'Virtue Trustee website: about section' },
      { kind: 'detail-2', alt: 'Virtue Trustee website: services and FAQ sections' },
    ],
    tint: '#D9DFE7',
  },
  {
    name: 'Crazy Crabs',
    category: 'Seafood restaurant · TTDI',
    desc: 'A bold, appetising site with table booking up front, the signature crab menu and private dining rooms.',
    tags: ['Website', 'Reservations', 'Menu'],
    shot: 'crazycrabs',
    mobile: false,
    details: [
      { kind: 'detail-1', alt: 'Crazy Crabs website: signature menu section' },
      { kind: 'detail-2', alt: 'Crazy Crabs website: private dining rooms' },
    ],
    tint: '#F2DCC4',
  },
]
