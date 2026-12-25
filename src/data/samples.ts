import type { PicId } from '../components/Pic'

export type Sample = { name: string; what: string; to: string; pic: PicId }

// Sample sites for made-up businesses, shown at the bottom of the Work page.
export const samples: Sample[] = [
  { name: 'Sebelas', what: 'A charcoal grill. You book by tapping your table on a floor plan.', to: '/concepts/sebelas', pic: 'sample-sebelas' },
  { name: 'Ondeh Bakehouse', what: 'A bakery, with the menu in tabs and pre-orders.', to: '/concepts/ondeh-bakehouse', pic: 'sample-ondeh' },
  { name: 'Halia House', what: 'A spa, with prices, times and a booking panel.', to: '/concepts/halia-house', pic: 'sample-halia' },
  { name: 'Northline Advisory', what: 'An accounting firm, with a tax calculator.', to: '/concepts/northline-advisory', pic: 'sample-northline' },
]
