import type { PicId } from '../components/Pic'

export type DesignItem = { id: PicId; title: string; kind: 'Packaging' | 'Posters' | 'Banners' }

// Packaging, posters and banners, in the order the Design page shows them. A banner fills a
// whole row, so the banners are spaced out between rows of smaller pieces.
export const designItems: DesignItem[] = [
  { id: 'pigking-boxes', title: 'Blind box packaging for PigKing', kind: 'Packaging' },
  { id: 'ascobeaut-poster', title: 'Product poster for Asco Beaut', kind: 'Posters' },
  { id: 'pigking-blackvinegar-packaging', title: 'Black vinegar trotter pouch for Mr Pig', kind: 'Packaging' },
  { id: 'pigking-curry-packaging', title: 'Pork curry pouch for Mr Pig', kind: 'Packaging' },
  { id: 'pigking-rendang-packaging', title: 'Pork rendang pouch for Mr Pig', kind: 'Packaging' },
  { id: 'pigking-lurou-packaging', title: 'Taiwan lurou pouch for Mr Pig', kind: 'Packaging' },
  { id: 'pigking-soup-packaging', title: 'Pepper pork stomach soup pouch for Mr Pig', kind: 'Packaging' },
  { id: 'butcher-mothersday', title: 'Mother’s Day banner for an online butcher', kind: 'Banners' },
  { id: 'pigking-promo', title: 'Blind box rules poster for PigKing', kind: 'Posters' },
  { id: 'ecofoya-sofa', title: 'Sofa promotion for Eco Foya', kind: 'Posters' },
  { id: 'ecofoya-mattress', title: 'Mattress poster for Eco Foya', kind: 'Posters' },
  { id: 'cabinetry-poster', title: 'Custom cabinetry poster', kind: 'Posters' },
  { id: 'butcher-singlesday', title: 'Singles’ Day pie banner', kind: 'Banners' },
  { id: 'pigking-packaging', title: 'Blind box, front and side', kind: 'Packaging' },
  { id: 'mrpig-packaging', title: 'Pork and fish paste bag for Mr Pig', kind: 'Packaging' },
  { id: 'ascobeaut-banner', title: 'Roll-up banner for Asco Beaut', kind: 'Banners' },
  { id: 'butcher-1212sale', title: '12.12 sale banner for an online butcher, 2018', kind: 'Banners' },
  { id: 'butcher-meatballs', title: 'Meatballs banner for an online butcher', kind: 'Banners' },
]
