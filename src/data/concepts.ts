import type { PicId } from '../components/Pic'

export type Concept = { name: string; what: string; desc: string; url: string; cover: PicId; phone: PicId }

// Practice sites for made-up businesses. They live at /concepts/<slug> and are
// noindexed; the pictures are captured from those pages.
export const concepts: Concept[] = [
  {
    name: 'Ondeh Bakehouse',
    what: 'Bakery and café',
    desc: 'A menu you can flip through, with pre-orders on WhatsApp.',
    url: '/concepts/ondeh-bakehouse',
    cover: 'ondeh-home',
    phone: 'ondeh-phone',
  },
  {
    name: 'Halia House',
    what: 'Spa',
    desc: 'Treatments, prices and a booking picker.',
    url: '/concepts/halia-house',
    cover: 'halia-home',
    phone: 'halia-phone',
  },
  {
    name: 'Northline Advisory',
    what: 'Accounting firm',
    desc: 'Drag the slider to estimate a small company’s tax.',
    url: '/concepts/northline-advisory',
    cover: 'northline-home',
    phone: 'northline-phone',
  },
]
