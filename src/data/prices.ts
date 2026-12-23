// The price list on the home page. Keep it in step with servicePages.ts,
// guides.ts and public/llms.txt.
export type Price = { group: 'websites' | 'design'; name: string; to?: string; body: string; time?: string; price: string }

export const prices: Price[] = [
  {
    group: 'websites',
    name: 'Landing page',
    to: '/services/landing-page-design-malaysia',
    body: 'One page with WhatsApp buttons and Google Maps, set up so people can find it. We write the words.',
    time: 'Takes about a week.',
    price: 'RM 1,500',
  },
  {
    group: 'websites',
    name: 'Business website',
    to: '/services/website-design-kuala-lumpur',
    body: 'Up to 8 pages, set up for Google and linked to your Google Business profile. You can edit it yourself.',
    time: 'Takes 3 to 4 weeks.',
    price: 'from RM 3,800',
  },
  {
    group: 'websites',
    name: 'Online store',
    to: '/services/ecommerce-website-malaysia',
    body: 'Customers pay by FPX or card. We set up stock and delivery, and show you how to handle orders.',
    time: 'Takes 6 to 8 weeks.',
    price: 'from RM 6,500',
  },
  {
    group: 'design',
    name: 'Social media design',
    to: '/services/social-media-design-malaysia',
    body: '8 posts a month for Instagram and Facebook, ready to publish.',
    price: 'RM 800 a month',
  },
  {
    group: 'design',
    name: 'Single design',
    to: '/design',
    body: 'One post, poster or banner. Ask us about menus and packaging.',
    price: 'from RM 150',
  },
  {
    group: 'design',
    name: 'Care plan',
    body: 'Hosting, SSL, daily backups, security updates and small edits. It’s RM 300 a month if you want your edits done first.',
    price: 'RM 150 a month',
  },
  {
    group: 'websites',
    name: 'Website and social together',
    body: 'A business website plus three months of social media design. RM 1,000 less than buying them separately.',
    price: 'RM 5,200',
  },
]
