import { workShot } from '../lib/images'

export type Project = {
  name: string
  category: string
  desc: string
  tags: string[]
  /** Live site (client work) or concept route. Omitted when there's no public link yet. */
  url?: string
  /** Full-page screenshot, shown scrolling inside a browser frame. */
  image: string
  /** Photo-style cover: the site's hero for client work, a stock photo for concepts. */
  cover: string
  /** Close-ups of standout sections (client work only). */
  details?: { base: string; alt: string }[]
}

export const projects: Project[] = [
  {
    name: 'Chi Hao (吃好)',
    category: 'Chinese restaurant · TTDI',
    desc: 'WhatsApp-integrated reservations, bilingual branding and a private dining showcase, built around the restaurant’s own food photography.',
    tags: ['Website', 'Bilingual', 'Reservations'],
    url: 'https://www.chihao.my/',
    image: '/images/chihao.jpg',
    cover: workShot('chihao-hero'),
    details: [
      { base: workShot('chihao-dishes'), alt: 'Chi Hao signature dishes section' },
      { base: workShot('chihao-visit'), alt: 'Chi Hao visit-us section with food photos' },
    ],
  },
  {
    name: 'Justwine',
    category: 'Wine bar & live music · TTDI',
    desc: 'A dark, editorial design with a photo gallery, a chef feature and a clear path to reservations.',
    tags: ['Website', 'Editorial', 'Gallery'],
    url: 'https://thebrickjw.my/',
    image: '/images/justwine.jpg',
    cover: workShot('justwine-hero'),
    details: [
      { base: workShot('justwine-gallery'), alt: 'Justwine photo gallery section' },
      { base: workShot('justwine-menu'), alt: 'Justwine menu and live music sections' },
    ],
  },
  {
    name: 'Crazy Crabs',
    category: 'Seafood restaurant · TTDI',
    desc: 'A bold, appetising site with table booking up front, the signature crab menu and private dining rooms.',
    tags: ['Website', 'Reservations', 'Menu'],
    image: '/images/crazycrabs.jpg',
    cover: workShot('crazycrabs-hero'),
    details: [
      { base: workShot('crazycrabs-menu'), alt: 'Crazy Crabs signature menu section' },
      { base: workShot('crazycrabs-private'), alt: 'Crazy Crabs private dining room gallery' },
    ],
  },
  {
    name: 'Virtue Trustee Berhad',
    category: 'Corporate trust services',
    desc: 'A multilingual corporate site with FAQ-driven trust content, a full service breakdown and an enquiry form.',
    tags: ['Corporate', 'Multilingual', 'Content'],
    url: 'https://virtuetrustee.my/',
    image: '/images/virtuetrustee.jpg',
    cover: workShot('virtuetrustee-hero'),
    details: [
      { base: workShot('virtuetrustee-services'), alt: 'Virtue Trustee individual and corporate trust services' },
      { base: workShot('virtuetrustee-why'), alt: 'Virtue Trustee why-choose-us section' },
    ],
  },
]
