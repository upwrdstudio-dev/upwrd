// Content for the SEO landing pages at /services/<slug>. Each targets a
// search real customers make; titles/descriptions for <head> live in
// pageMeta.json under the same path.

export type ServicePage = {
  slug: string
  /** Short label used in links and breadcrumbs. */
  label: string
  /** The same thing inside a sentence. */
  inline: string
  /** H1: contains the search phrase the page targets. */
  heading: string
  intro: string
  includesTitle: string
  includes: { title: string; body: string }[]
  price: { label: string; value: string; note: string }
  faqs: { q: string; a: string }[]
  whatsapp: string
  /** Copy only this page has, so it isn't just the shared template. */
  details?: { heading: string; body: string[] }
  /** A worked example or comparison, set as a table. */
  table?: { heading: string; intro: string; head: string[]; rows: string[][]; note?: string }
  /** Guide slugs (guideMeta.ts) to link from this page. */
  guides?: string[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'website-development-malaysia',
    guides: ['website-cost-malaysia', 'wordpress-vs-wix-vs-custom', 'landing-page-vs-website', 'com-vs-my-vs-com-my-domain'],
    label: 'Website Development Malaysia',
    inline: 'website development',
    heading: 'Website development in Malaysia',
    intro:
      'We design, write and build websites for Malaysian businesses, from one page to a full online store. This page shows what you get, what it costs in the first year, and what we build with.',
    includesTitle: 'What’s included',
    includes: [
      { title: 'Design', body: 'Made for your business, and for phones first. You see it before we build it.' },
      { title: 'The words', body: 'We plan the pages and write the text in English, Malay, Mandarin or Cantonese.' },
      { title: 'Development', body: 'Coded from scratch with React and Tailwind CSS, like this website. Online stores are built on WordPress.' },
      { title: 'Google setup', body: 'Page titles, descriptions, structured data, a sitemap, and a link to your Google Business Profile.' },
      { title: 'WhatsApp and forms', body: 'WhatsApp buttons with the first message already typed, so an enquiry takes one tap.' },
      { title: 'Handover', body: 'The domain, the files and the logins are yours. If it’s an online store, we show you how to run it.' },
    ],
    table: {
      heading: 'What a business website costs in its first year',
      intro: 'Most quotes only show the price of building the site. This is the whole first year for a website of up to 8 pages.',
      head: ['', 'Cost', 'Do you need it?'],
      rows: [
        ['Design, writing and development, up to 8 pages', 'from RM 3,000', 'Yes, once'],
        ['Domain name', 'about RM 50 to 150 a year', 'Yes'],
        ['Care plan: hosting, SSL, backups, updates, small edits', 'RM 150 a month, RM 1,800 a year', 'Only if you don’t have hosting, or don’t want to look after it'],
        ['Total with the care plan', 'from about RM 4,850', ''],
        ['Total with your own hosting', 'from about RM 3,050, plus your hosting', ''],
      ],
      note: 'A landing page is RM 1,000 and an online store starts from RM 4,000. You pay half to begin and half when it’s finished.',
    },
    price: { label: 'Website development', value: 'from RM 1,000', note: 'Landing pages are RM 1,000, business websites start from RM 3,000 and online stores from RM 4,000.' },
    details: {
      heading: 'What we build with',
      body: [
        'We build landing pages and business websites with React and Tailwind CSS. There’s less to load, so they open faster, and there are no plugins to update every month. The website you’re reading is built that way.',
        'Online stores are different. You’ll be changing products, prices and stock all the time, so we build those on WordPress, where you can do it yourself. On any other website, you send us the change on WhatsApp and we make it. Small edits are included in the care plan.',
        'You get all the files, and plenty of developers work with React and WordPress, so someone else can take over later. If you don’t need a website yet, we’ll tell you.',
      ],
    },
    faqs: [
      {
        q: 'How much does website development cost in Malaysia?',
        a: 'With UPWRD, a landing page is RM 1,000, a business website of up to 8 pages starts from RM 3,000 and an online store from RM 4,000. Larger agencies usually charge more. You get one fixed price before we start.',
      },
      {
        q: 'How long does it take?',
        a: 'About a week for a landing page, 3 to 4 weeks for a business website and 6 to 8 weeks for an online store. The usual delay is waiting for photos and feedback.',
      },
      {
        q: 'What’s the difference between web design and web development?',
        a: 'Design is how the website looks and reads. Development is building it so it works: the pages, the forms, the payments, the speed. Here the same person does both, so nothing gets lost between them.',
      },
      {
        q: 'Can you make it in Malay and Chinese as well as English?',
        a: 'Yes. We work in English, Bahasa Malaysia, Mandarin and Cantonese. Each language needs its own pages, so tell us which ones you want and we’ll include them in the quote.',
      },
      {
        q: 'Can customers pay on the website?',
        a: 'Yes, on an online store. They pay by FPX or card, and you handle the products, stock and orders yourself.',
      },
      {
        q: 'Does my website need a privacy notice?',
        a: 'If it collects names, phone numbers or emails through a form, yes. The Personal Data Protection Act asks for a written notice in Malay and English. We can add the page for you. If you collect anything sensitive, have a lawyer check the wording.',
      },
      {
        q: 'Will it be on the first page of Google?',
        a: 'Nobody can promise that. We set the site up properly so Google can read it. After that it depends on your competitors, your reviews, how useful your pages are and which other websites link to you.',
      },
    ],
    whatsapp: "Hi UPWRD! I'd like a quote for website development.",
  },
  {
    slug: 'website-design-kuala-lumpur',
    guides: ['website-cost-malaysia', 'does-my-business-need-a-website', 'wordpress-vs-wix-vs-custom'],
    label: 'Website Design Kuala Lumpur',
    inline: 'business websites',
    heading: 'Website design in Kuala Lumpur',
    intro:
      'We design and build websites for small and medium businesses in Kuala Lumpur and the Klang Valley. They load fast on a phone, and customers can WhatsApp you from any page.',
    includesTitle: 'Every website includes',
    includes: [
      { title: 'Designed for phones first', body: 'That’s where most of your customers will see it.' },
      { title: 'WhatsApp buttons', body: 'On every page, with the first message already typed.' },
      { title: 'Google setup', body: 'Page titles, descriptions and a sitemap, plus links to Google Maps and your Google Business Profile.' },
      { title: 'The writing', body: 'We plan the pages and write the text. You check it and tell us what to change.' },
      { title: 'Coded from scratch', body: 'With React and Tailwind CSS, not a ready-made theme.' },
      { title: 'You own it', body: 'The domain is in your name, and the site is yours once it’s paid for.' },
    ],
    price: { label: 'Business Website', value: 'from RM 3,000', note: 'Landing pages are RM 1,000 and online stores start from RM 4,000.' },
    faqs: [
      {
        q: 'How much does a website cost in Kuala Lumpur?',
        a: 'With UPWRD, a landing page is RM 1,000, a 5–8 page business website starts from RM 3,000 and an online store from RM 4,000. You get a fixed quote before we start.',
      },
      {
        q: 'Do you only work with businesses in Kuala Lumpur?',
        a: 'We’re based in Kuala Lumpur and work mostly with businesses across the Klang Valley, but most projects run on WhatsApp and video calls, so we can work with businesses anywhere in Malaysia.',
      },
      {
        q: 'How long does it take to build a website?',
        a: 'About a week for a landing page, 3–4 weeks for a business website and 6–8 weeks for an online store, depending on how quickly content and feedback come in.',
      },
      {
        q: 'Will my website show up on Google?',
        a: 'Every site is set up with the technical SEO Google needs, plus a sitemap and Google Business Profile link. How high you rank also depends on your competitors, your content and your reviews.',
      },
    ],
    whatsapp: "Hi UPWRD! I'm looking for a website for my business in KL.",
  },
  {
    slug: 'restaurant-website-design',
    label: 'Restaurant & Café Websites',
    inline: 'restaurant and café websites',
    heading: 'Restaurant & café website design in Malaysia',
    intro:
      'For restaurants, cafés, bakeries and bars. People can see the menu, find you on the map, and book or order on WhatsApp.',
    includesTitle: 'What we put on a restaurant site',
    includes: [
      { title: 'The menu', body: 'Written on the page with prices and photos, so nobody has to open a PDF. When something changes, send it on WhatsApp and we update it.' },
      { title: 'Bookings and orders', body: 'A WhatsApp button that opens with the booking message already typed.' },
      { title: 'Where and when', body: 'Google Maps, opening hours and where to park.' },
      { title: 'More than one language', body: 'English with Chinese or Bahasa Malaysia, if your customers need it.' },
      { title: 'Private rooms and events', body: 'Pages for private rooms, catering, live music or event bookings.' },
      { title: 'Big photos', body: 'Of the food and the room.' },
    ],
    details: {
      heading: 'How people choose where to eat',
      body: [
        'Most people decide on their phone in a few minutes. They check the menu and prices, look at the photos, see if you’re open and work out where to park. If they can’t find something, they go to the next place on Google Maps. So we put those things first.',
        'For Chi Hao (吃好), a Chinese restaurant in TTDI, we put the whole menu on the site in Chinese and English, and gave each private room its own photo and seat count. The Brick by Justwine is a steakhouse and wine bar, so that site is mostly photos, then the chef, the menu and the live music.',
        'We can also design your menus, posters and social media posts in the same style as the website.',
      ],
    },
    guides: ['restaurant-cafe-website-checklist', 'restaurant-menu-online', 'whatsapp-button-website'],
    price: { label: 'Restaurant website', value: 'from RM 3,000', note: 'A one-page site is RM 1,000.' },
    faqs: [
      {
        q: 'Can customers book a table or order through the website?',
        a: 'Yes. The simplest option is a WhatsApp button that opens a pre-filled booking or order message. We can also connect a booking system if you already use one.',
      },
      {
        q: 'Can I update the menu and prices myself?',
        a: 'We do that for you. Send us the new dish or price on WhatsApp and we change it on the website. Small edits like that are included in the care plan, at RM 150 a month.',
      },
      {
        q: 'Do I still need a website if I have Instagram and GrabFood?',
        a: 'They help people find you. A website is what comes up when someone Googles your name, with your menu, hours, location and booking in one place, and nobody takes a commission.',
      },
      {
        q: 'Should our menu be a PDF?',
        a: 'We recommend a menu written on the page instead. PDFs are slow to open and awkward to read on a phone. A menu on the page loads faster, reads well on any screen and is quicker to update when prices change.',
      },
      {
        q: 'Can the website show our halal status?',
        a: 'Yes. If you hold a valid halal certificate from JAKIM or your state religious authority, we display it clearly. If you’re pork-free but not certified, we describe that accurately instead.',
      },
      {
        q: 'Can our website and menu be in more than one language?',
        a: 'Yes. We can set up your menu and key pages in English plus Chinese or Bahasa Malaysia, depending on who your customers are.',
      },
    ],
    whatsapp: "Hi UPWRD! I'm interested in a website for my restaurant/café.",
  },
  {
    slug: 'spa-salon-website-design',
    guides: ['google-business-profile-malaysia', 'landing-page-vs-website', 'website-cost-malaysia'],
    label: 'Spa & Salon Websites',
    inline: 'spa and salon websites',
    heading: 'Spa & salon website design in Malaysia',
    intro:
      'For spas, salons, aesthetic clinics and beauty studios. Customers can look through treatments, check prices and book in a few taps, instead of going back and forth on DM.',
    includesTitle: 'What we put on a spa or salon site',
    includes: [
      { title: 'Treatments', body: 'Each one with how long it takes, what it costs and a short description.' },
      { title: 'Booking', body: 'On WhatsApp, or through the booking system you already use.' },
      { title: 'Packages and memberships', body: 'With what’s included, what it costs and how to join.' },
      { title: 'A design that matches your shop', body: 'In the same colours and style as the shop and your Instagram.' },
      { title: 'Reviews', body: 'Your Google reviews, because people read them before they book a treatment.' },
      { title: 'Social media posts', body: 'In the same style as the website, at RM 800 a month for 8 posts.' },
    ],
    price: { label: 'Spa or salon website', value: 'from RM 3,000', note: 'Social media posts in the same style are RM 800 a month.' },
    faqs: [
      {
        q: 'Can customers book appointments on the website?',
        a: 'Yes, through a pre-filled WhatsApp booking message, or by connecting an online booking system if you already use one.',
      },
      {
        q: 'Can we update treatments and prices ourselves?',
        a: 'We do that for you. Send us the new treatment, price or promotion on WhatsApp and we change it on the website. Small edits like that are included in the care plan, at RM 150 a month.',
      },
      {
        q: 'Do you also design our social media posts?',
        a: 'Yes. It’s RM 800 a month for 8 posts, in the same style as your website.',
      },
    ],
    whatsapp: "Hi UPWRD! I'm interested in a website for my spa/salon.",
  },
  {
    slug: 'professional-services-website-design',
    guides: ['does-my-business-need-a-website', 'com-vs-my-vs-com-my-domain', 'website-cost-malaysia'],
    label: 'Professional Services Websites',
    inline: 'websites for professional firms',
    heading: 'Websites for professional services firms',
    intro:
      'For accounting firms, law firms, trust companies and consultancies. We explain what you do in plain words and make it easy for new clients to contact you.',
    includesTitle: 'What we put on a firm’s site',
    includes: [
      { title: 'A page for each service', body: 'In plain words, so clients know what you do before they call.' },
      { title: 'Common questions', body: 'The ones clients always ask you. They help people find you on Google too.' },
      { title: 'More than one language', body: 'English, Bahasa Malaysia and Chinese, if your clients need them.' },
      { title: 'Enquiries', body: 'A form or a WhatsApp button that goes straight to the right person.' },
      { title: 'A calculator', body: 'For fees, tax or anything else clients ask you to work out.' },
      { title: 'A serious design', body: 'Nothing flashy.' },
    ],
    price: { label: 'Firm website', value: 'from RM 3,000', note: '' },
    faqs: [
      {
        q: 'Can the website be in more than one language?',
        a: 'Yes. We’ve built multilingual sites for corporate clients and can set up English, Bahasa Malaysia and Chinese versions.',
      },
      {
        q: 'Can you build a calculator or estimator for our site?',
        a: 'Yes. It could work out a fee, a tax estimate or a loan repayment. Tell us what clients keep asking you for.',
      },
      {
        q: 'Can enquiries go directly into our system?',
        a: 'Enquiries go straight to your email or WhatsApp, so the right person sees them right away.',
      },
    ],
    whatsapp: "Hi UPWRD! I'm interested in a website for our firm.",
  },
  {
    slug: 'ecommerce-website-malaysia',
    guides: ['website-cost-malaysia', 'com-vs-my-vs-com-my-domain', 'wordpress-vs-wix-vs-custom'],
    label: 'E-commerce Websites',
    inline: 'online stores',
    heading: 'E-commerce website design in Malaysia',
    intro:
      'Online stores for Malaysian businesses. Customers pay you directly by FPX or card, and you manage the products and orders yourself.',
    includesTitle: 'Every online store includes',
    includes: [
      { title: 'FPX and card payments', body: 'Customers pay by FPX online banking or card through a Malaysian payment gateway.' },
      { title: 'Products you manage', body: 'We build the store on WordPress, so you can add products, change prices and stock, and run promotions yourself.' },
      { title: 'Delivery and pickup', body: 'Shipping rates, delivery areas and self-pickup.' },
      { title: 'A short checkout', body: 'Made for phones, where most people shop.' },
      { title: 'Orders', body: 'New orders and customer details in one place. We show you how it works when we hand it over.' },
      { title: 'Google setup', body: 'So people can find your products by searching.' },
    ],
    price: { label: 'Online store', value: 'from RM 4,000', note: 'It usually takes 6 to 8 weeks. The care plan is RM 150 a month.' },
    faqs: [
      {
        q: 'Can customers pay with FPX online banking?',
        a: 'Yes. We connect a Malaysian payment gateway so customers can pay by FPX online banking or card. Many gateways also support e-wallets, depending on the one you choose.',
      },
      {
        q: 'What do I need to accept online payments?',
        a: 'Payment gateways usually ask for your SSM business registration and a business bank account. We check what you need before we start.',
      },
      {
        q: 'Should I sell on Shopee or Lazada instead?',
        a: 'Marketplaces are good for reach, but they charge fees on each sale and your products sit next to your competitors’. Your own store gives you your own branding and customer list, with only payment gateway fees. Many businesses use both.',
      },
      {
        q: 'Can I manage products and orders myself?',
        a: 'Yes. You can add products, change prices and stock, and manage orders yourself, and we walk you through it at handover.',
      },
      {
        q: 'How long does an online store take?',
        a: 'Usually 6–8 weeks, depending on how many products you have and how quickly photos and product details come in.',
      },
    ],
    whatsapp: "Hi UPWRD! I'm interested in an online store for my business.",
  },
  {
    slug: 'website-redesign-malaysia',
    guides: ['website-redesign-signs', 'website-cost-malaysia', 'wordpress-vs-wix-vs-custom'],
    label: 'Website Redesign',
    inline: 'redesigns',
    heading: 'Website redesign for Malaysian businesses',
    intro:
      'For websites that are slow, old or hard to use on a phone. We rebuild yours to load fast and get you more WhatsApp messages. You keep your domain, and the pages Google already knows keep working.',
    includesTitle: 'Every redesign includes',
    includes: [
      { title: 'A check first', body: 'We look at your current site and tell you what’s wrong with it. Sometimes it only needs a few fixes.' },
      { title: 'Designed for phones first', body: 'With text you can read and buttons you can tap.' },
      { title: 'Faster pages', body: 'Less code, and images saved at the right size.' },
      { title: 'New text', body: 'We rewrite the main pages so it’s clear what you do, where you are and how to reach you.' },
      { title: 'Your place on Google', body: 'Your domain stays the same, and any page whose address changes gets a permanent redirect.' },
      { title: 'Coded from scratch', body: 'With React and Tailwind CSS, so there are no plugins to keep updated.' },
    ],
    price: { label: 'Website redesign', value: 'from RM 1,000', note: 'It’s RM 1,000 for a one-page site and from RM 3,000 for a full business website.' },
    faqs: [
      {
        q: 'Will I lose my Google rankings if I redesign my website?',
        a: 'Not if it’s done carefully. We keep your domain, carry over the content that works, and set up permanent (301) redirects for any page whose address changes, so visitors and Google land in the right place.',
      },
      {
        q: 'Can you redesign a WordPress or Wix website?',
        a: 'Yes. We rebuild the pages with React and Tailwind CSS, or on WordPress if it’s an online store. You keep your domain, and we carry over the text and photos worth keeping.',
      },
      {
        q: 'How do I know if my website needs a redesign?',
        a: 'Common signs: it’s hard to use on a phone, it loads slowly, the information is out of date, or visitors rarely contact you. Send us the link and we’ll tell you if it needs a redesign or just a few fixes.',
      },
      {
        q: 'How long does a redesign take?',
        a: 'About a week for a one-page site and 3–4 weeks for a full business website, depending on how quickly content and feedback come in.',
      },
    ],
    whatsapp: "Hi UPWRD! I'd like to redesign my website.",
  },
  {
    slug: 'landing-page-design-malaysia',
    guides: ['landing-page-vs-website', 'website-cost-malaysia', 'does-my-business-need-a-website'],
    label: 'Landing Page Design',
    inline: 'landing pages',
    heading: 'Landing page design in Malaysia',
    intro:
      'One page that says what you do and gets people to WhatsApp, call or book you. Good for a new business, a single service or a promotion.',
    includesTitle: 'Every landing page includes',
    includes: [
      { title: 'Designed for phones first', body: 'That’s where most people will see it.' },
      { title: 'WhatsApp buttons', body: 'Near the top and again at the end.' },
      { title: 'Google Maps and basic SEO', body: 'Your location, page title and description, so people can find you.' },
      { title: 'The writing', body: 'We plan the page and write the text. You check it and tell us what to change.' },
      { title: 'Ready in about a week', body: 'If your photos and details are ready.' },
      { title: 'Room to grow', body: 'The design, copy and photos carry over if you later want a full website.' },
    ],
    price: { label: 'Landing page', value: 'RM 1,000', note: 'It takes about a week, and we write the text.' },
    faqs: [
      {
        q: 'What is the difference between a landing page and a website?',
        a: 'A landing page is one page with one goal, such as getting WhatsApp enquiries. A business website has separate pages for your services, about and contact, and can show up for more searches on Google. Many businesses start with a landing page and grow it later.',
      },
      {
        q: 'Can a landing page show up on Google?',
        a: 'Yes, especially for your business name and a few closely related searches. Every landing page is set up with a page title, description and Google Maps link.',
      },
      {
        q: 'Can I run ads to my landing page?',
        a: 'Yes, it’s a good place to send Facebook, Instagram or Google ads. There’s one message on the page and one thing to do.',
      },
      {
        q: 'Can I add more pages later?',
        a: 'Yes. When you’re ready, the design, copy and photos carry over into a full business website.',
      },
    ],
    whatsapp: "Hi UPWRD! I'm interested in a landing page for my business.",
  },
  {
    slug: 'social-media-design-malaysia',
    guides: ['google-business-profile-malaysia', 'does-my-business-need-a-website', 'restaurant-cafe-website-checklist'],
    label: 'Social Media Design',
    inline: 'social media design',
    heading: 'Social media design for Malaysian businesses',
    intro:
      'Posts for your Instagram and Facebook, designed every month in the same style as your website.',
    includesTitle: 'Social media design includes',
    includes: [
      { title: '8 posts a month', body: 'Finished and ready to publish, for RM 800 a month.' },
      { title: 'Your own look', body: 'We use your colours and fonts.' },
      { title: 'Your customers’ language', body: 'English, Bahasa Malaysia or Chinese, for promotions, new products and festive seasons.' },
      { title: 'Single designs', body: 'One post, banner or poster starts from RM 150.' },
      { title: 'Print', body: 'We also design menus, posters and packaging. Ask us for a price.' },
      { title: 'With a website', body: 'A business website plus three months of posts is RM 4,400.' },
    ],
    price: { label: 'Social media design', value: 'RM 800 a month', note: 'That’s 8 posts. A single design starts from RM 150.' },
    faqs: [
      {
        q: 'How much does social media design cost?',
        a: 'RM 800 a month for 8 posts, or from RM 150 for a single design. Menus, posters and packaging are available on request.',
      },
      {
        q: 'Can you match our website and brand?',
        a: 'Yes. We use your colours and fonts. If we’re also building your website, we design both together.',
      },
      {
        q: 'Is there a bundle with a website?',
        a: 'Yes. You can get a business website plus three months of social media design (8 posts a month) for RM 4,400.',
      },
      {
        q: 'Where can I see examples?',
        a: 'Our design portfolio at upwrdstudio.com/design shows social media, campaign and packaging work for Malaysian brands.',
      },
    ],
    whatsapp: "Hi UPWRD! I'm interested in monthly social media design.",
  },
]
