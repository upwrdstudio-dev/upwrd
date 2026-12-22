import { photo } from '../lib/images'

// Banner and card photos for service pages and guides, keyed by slug.
// Kept apart from the (long) copy files so swapping a picture is a one-line change.

type Img = { base: string; alt: string }

export const serviceImages: Record<string, Img> = {
  'website-design-kuala-lumpur': { base: photo('workspace'), alt: 'A designer’s desk with a laptop and monitor' },
  'restaurant-website-design': { base: photo('cafe'), alt: 'A bright café interior with a counter and tables' },
  'spa-salon-website-design': { base: photo('halia-facial'), alt: 'A facial treatment at a skin studio' },
  'professional-services-website-design': { base: photo('northline-meeting'), alt: 'A team meeting at an advisory firm' },
  'ecommerce-website-malaysia': { base: photo('shop-counter'), alt: 'A customer paying by phone at a shop counter' },
  'website-redesign-malaysia': { base: photo('tablet-wireframe'), alt: 'Sketching a website layout on a tablet' },
  'landing-page-design-malaysia': { base: photo('laptop-site'), alt: 'A landing page open on a laptop' },
  'social-media-design-malaysia': { base: photo('swatches'), alt: 'Colour swatches and design work on a desk' },
}

export const fallbackServiceImage: Img = serviceImages['website-design-kuala-lumpur']

export const guideImages: Record<string, Img> = {
  'website-cost-malaysia': { base: photo('notebook'), alt: 'Planning costs in a notebook' },
  'does-my-business-need-a-website': { base: photo('open-sign'), alt: 'An “Open” sign on a small shop door' },
  'wordpress-vs-wix-vs-custom': { base: photo('workspace'), alt: 'A laptop on a tidy desk' },
  'google-business-profile-malaysia': { base: photo('phone'), alt: 'Checking a business on a phone' },
  'com-vs-my-vs-com-my-domain': { base: photo('typing'), alt: 'Typing on a laptop' },
  'landing-page-vs-website': { base: photo('laptop-site'), alt: 'A web page open on a laptop' },
  'restaurant-cafe-website-checklist': { base: photo('ondeh-space'), alt: 'A café counter with a menu board' },
  'whatsapp-button-website': { base: photo('shop-counter'), alt: 'A customer at a shop counter with their phone' },
  'restaurant-menu-online': { base: photo('ondeh-pastries'), alt: 'Pastries on a bakery counter' },
  'get-more-google-reviews': { base: photo('team-cafe'), alt: 'Friends chatting over laptops at a café' },
  'website-redesign-signs': { base: photo('wireframe'), alt: 'Sketching a new website layout on paper' },
}

export const fallbackGuideImage: Img = { base: photo('notebook'), alt: 'A notebook with a checklist' }
