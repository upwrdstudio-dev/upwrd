// Lightweight index of the guides (titles and summaries only), so pages that
// just list or link to guides don't download every guide's full text.

export type GuideMeta = {
  slug: string
  /** Short label for cards and breadcrumbs. */
  label: string
  title: string
  summary: string
  published: string
  updated: string
  readMins: number
}

export const guideMeta: GuideMeta[] = [
  {
    slug: 'website-cost-malaysia',
    label: 'Website cost in Malaysia',
    title: 'How much does a website cost in Malaysia? (2026 guide)',
    summary: 'What landing pages, business websites and online stores cost in Malaysia, and what quotes tend to leave out.',
    published: '2026-10-13',
    updated: '2026-10-13',
    readMins: 6,
  },
  {
    slug: 'does-my-business-need-a-website',
    label: 'Does my business need a website?',
    title: 'Does my small business need a website in 2026?',
    summary: 'What a website does that Instagram doesn’t, and when one page is enough.',
    published: '2026-10-13',
    updated: '2026-10-13',
    readMins: 5,
  },
  {
    slug: 'wordpress-vs-wix-vs-custom',
    label: 'WordPress vs Wix vs custom',
    title: 'WordPress vs Wix vs a custom-coded website: which is right for your business?',
    summary: 'Three ways to build a website, compared on cost, who owns it, and how easy it is to change.',
    published: '2026-10-13',
    updated: '2026-10-13',
    readMins: 6,
  },
  {
    slug: 'google-business-profile-malaysia',
    label: 'Get on Google Maps',
    title: 'How to get your business on Google Maps in Malaysia (Google Business Profile guide)',
    summary: 'Set up and verify a free Google Business Profile step by step, including what to do if you work from home or don’t have a shop.',
    published: '2026-10-15',
    updated: '2026-10-15',
    readMins: 7,
  },
  {
    slug: 'com-vs-my-vs-com-my-domain',
    label: '.com vs .my vs .com.my',
    title: '.com vs .my vs .com.my: which domain should a Malaysian business choose?',
    summary: 'Who can register each one, what they cost, and how to pick a good name.',
    published: '2026-10-15',
    updated: '2026-10-15',
    readMins: 5,
  },
  {
    slug: 'landing-page-vs-website',
    label: 'Landing page vs full website',
    title: 'Landing page vs full website: which does your small business need?',
    summary: 'What one page can do, when you need more, and what to put on each.',
    published: '2026-10-15',
    updated: '2026-10-15',
    readMins: 5,
  },
  {
    slug: 'restaurant-cafe-website-checklist',
    label: 'Café & restaurant website checklist',
    title: 'What should a café or restaurant website have? A checklist for Malaysian F&B',
    summary: 'Menu, location, booking, halal status, and the mistakes we see most.',
    published: '2026-10-15',
    updated: '2026-10-15',
    readMins: 6,
  },
  {
    slug: 'whatsapp-button-website',
    label: 'Add a WhatsApp button',
    title: 'How to add a WhatsApp button to your website (with a pre-filled message)',
    summary: 'How to make the link, type the first message for your customers, and where to put the button.',
    published: '2026-10-30',
    updated: '2026-10-30',
    readMins: 5,
  },
  {
    slug: 'restaurant-menu-online',
    label: 'Put your menu online',
    title: 'How to put your café or restaurant menu online (without a PDF)',
    summary: 'On your website, on Google Maps and behind the QR codes on your tables, with only one menu to update.',
    published: '2026-10-30',
    updated: '2026-10-30',
    readMins: 5,
  },
  {
    slug: 'get-more-google-reviews',
    label: 'Get more Google reviews',
    title: 'How to get more Google reviews for your business (without breaking Google’s rules)',
    summary: 'Where to find your review link and QR code, when to ask, and what Google removes reviews for.',
    published: '2026-10-30',
    updated: '2026-10-30',
    readMins: 5,
  },
  {
    slug: 'website-redesign-signs',
    label: 'Signs you need a redesign',
    title: 'Does your website need a redesign? 8 signs, and what to fix first',
    summary: 'A test you can do on your phone, and which problems only need a quick fix.',
    published: '2026-10-30',
    updated: '2026-10-30',
    readMins: 6,
  },
]
