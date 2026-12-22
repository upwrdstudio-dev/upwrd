// The price list on the home page. Keep it in step with servicePages.ts,
// guides.ts and public/llms.txt.
export type Price = { name: string; to?: string; body: string; time?: string; price: string; note?: string }

export const prices: Price[] = [
  {
    name: 'Landing page',
    to: '/services/landing-page-design-malaysia',
    body: 'One page with WhatsApp buttons, Google Maps and basic SEO. We write the words.',
    time: 'About a week',
    price: 'RM 1,500',
  },
  {
    name: 'Business website',
    to: '/services/website-design-kuala-lumpur',
    body: 'Up to 8 pages, with your menu, services or portfolio, full SEO setup and a Google Business link. You can edit it yourself.',
    time: '3–4 weeks',
    price: 'from RM 3,800',
  },
  {
    name: 'Online store',
    to: '/services/ecommerce-website-malaysia',
    body: 'FPX and card payments, stock, delivery and shipping, and a walkthrough on handling orders.',
    time: '6–8 weeks',
    price: 'from RM 6,500',
  },
  {
    name: 'Social media design',
    to: '/services/social-media-design-malaysia',
    body: '8 posts a month, ready to publish.',
    time: 'Every month',
    price: 'RM 800 a month',
  },
  {
    name: 'Single design',
    to: '/design',
    body: 'One post, poster or banner. Ask us about menus and packaging.',
    price: 'from RM 150',
  },
  {
    name: 'Care plan',
    body: 'Hosting, SSL, daily backups, security updates and small edits. RM 300 a month if you want edits done first.',
    time: 'Every month',
    price: 'RM 150 a month',
  },
  {
    name: 'Website and social together',
    body: 'A business website plus three months of social media design. RM 1,000 less than buying them separately.',
    price: 'RM 5,200',
  },
]
