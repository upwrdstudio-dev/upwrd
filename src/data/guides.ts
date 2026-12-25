// Long-form guides at /guides/<slug>. Written to answer the questions small
// business owners actually search (and ask AI assistants), in plain language.
// <head> titles/descriptions live in pageMeta.json under the same path.

import { guideMeta, type GuideMeta } from './guideMeta'

const meta = (slug: string) => {
  const m = guideMeta.find((g) => g.slug === slug)
  if (!m) throw new Error(`Missing guide meta: ${slug}`)
  return m
}

export type Block =
  | { p: string }
  | { list: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string }

export type Guide = GuideMeta & {
  /** The direct answer, shown first. */
  answer: string
  sections: { heading: string; blocks: Block[] }[]
  faqs: { q: string; a: string }[]
  related: { label: string; to: string }[]
  sources?: { label: string; url: string }[]
}

export const guides: Guide[] = [
  {
    ...meta('website-cost-malaysia'),
    answer:
      'In Malaysia, a simple landing page usually costs about RM 800–2,000, a 5–8 page business website roughly RM 1,500–6,000 with a freelancer or small studio (RM 5,000–15,000 with an agency), and an online store from about RM 5,000. On top of that, budget roughly RM 50–150 a year for a domain and RM 150–500 a month if you want hosting and maintenance handled for you.',
    sections: [
      {
        heading: 'Typical price ranges',
        blocks: [
          {
            table: {
              head: ['Type of website', 'Freelancer / small studio', 'Agency'],
              rows: [
                ['Landing page (1 page)', '~RM 800 – 2,000', 'varies widely'],
                ['Business website (5–8 pages)', '~RM 1,500 – 6,000', '~RM 5,000 – 15,000'],
                ['Online store (e-commerce)', '~RM 5,000 – 12,000', '~RM 10,000 – 30,000+'],
                ['Monthly care (hosting, updates)', '~RM 150 – 500 / month', '~RM 500 – 1,500 / month'],
              ],
            },
          },
          {
            note: 'We collected these from Malaysian pricing guides in 2025 and 2026. Quotes vary a lot, so compare what each one includes as well as the total.',
          },
        ],
      },
      {
        heading: 'What changes the price',
        blocks: [
          {
            list: [
              'Number of pages: every extra page means more design, writing and testing.',
              'Design: a template is cheaper. A design made for your business costs more.',
              'Features: online payments, bookings, multiple languages, member areas or calculators all add work.',
              'Content: whether you supply the text and photos, or the designer writes and sources them.',
              'Who builds it: freelancers and small studios are usually cheaper than agencies, which carry more overheads.',
            ],
          },
        ],
      },
      {
        heading: 'Costs that get left out of quotes',
        blocks: [
          { p: 'Cheap quotes often leave out things you’ll have to pay for anyway. Ask whether the price includes:' },
          {
            list: [
              'Domain name: usually around RM 50–150 a year for a .com or .my ([which to choose](/guides/com-vs-my-vs-com-my-domain)).',
              'Hosting: the server your site runs on, paid monthly or yearly.',
              'Writing and photos: some quotes assume you’ll provide both.',
              'Maintenance: security updates, backups and small edits after launch.',
              'Revisions: how many rounds of changes are included before extra charges apply.',
            ],
          },
        ],
      },
      {
        heading: 'When to be careful with a quote',
        blocks: [
          {
            list: [
              'You won’t own the domain or the website. The domain should be registered in your name.',
              'There’s one number and no list of pages or features. That usually means extra bills later.',
              'The price is very low and they have no past work to show you.',
              'Nobody mentions phones, which is where most people will see your site.',
            ],
          },
        ],
      },
      {
        heading: 'What UPWRD charges',
        blocks: [
          {
            p: 'A landing page is RM 1,000, a business website starts from RM 3,000 and an online store from RM 4,000. We agree the price before we start. It includes the writing and three rounds of changes, and you own the website and domain once it’s paid for.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a cheap website worth it?',
        a: 'It can be, if it’s fast, works on phones and you own it. Check what’s missing before you pay. Very cheap websites often come without ownership, writing or maintenance.',
      },
      {
        q: 'Do I need to pay every month for a website?',
        a: 'You’ll always pay for a domain (yearly) and hosting (monthly or yearly). A monthly care plan is optional. It covers updates, backups and small edits so you don’t have to.',
      },
      {
        q: 'How long does it take to build a website?',
        a: 'Roughly a week for a landing page, 3–4 weeks for a business website and 6–8 weeks for an online store, depending on how quickly content and feedback come in.',
      },
    ],
    related: [
      { label: 'Our pricing', to: '/#pricing' },
      { label: 'Website design in Kuala Lumpur', to: '/services/website-design-kuala-lumpur' },
    ],
    sources: [
      { label: 'Rebrand: web design pricing for Malaysian SMEs', url: 'https://www.rebrand.com.my/web-design-pricing-malaysia-smes/' },
      { label: 'Walk Production: Malaysia web design price', url: 'https://www.walkproduction.com/blog/malaysia-web-design-price/' },
      { label: 'Kang Xiang: website design price list (2026)', url: 'https://kangxiang.info/website-design-price-malaysia-cost' },
      { label: 'Ulement: website cost in Malaysia (2026)', url: 'https://ulement.com/how-much-does-a-wordpress-website-cost-in-malaysia/' },
      { label: 'Jumix Design: website maintenance cost (2026)', url: 'https://jumixdesign.com/website-maintenance-cost-malaysia-2026/' },
    ],
  },
  {
    ...meta('does-my-business-need-a-website'),
    answer:
      'For most small businesses, yes. When people hear about you (from a friend, on Instagram or on Google Maps) they search your name before they visit, call or book. If nothing comes up, some of them go elsewhere. A website also helps you show up on Google. You can start with only social media, but you don’t control what happens to it.',
    sections: [
      {
        heading: 'What a website does for a small business',
        blocks: [
          {
            list: [
              'Customers Google you before they visit. If nothing comes up, they often pick a competitor who does.',
              'It shows you’re a real business, even if you opened last month.',
              'It helps you show up on Google Maps and search, especially when it’s linked to your Google Business Profile.',
              'You own it. Social platforms change their rules, but your website and domain stay yours.',
              'Your menu, prices, hours and location are always there, so you answer the same questions less often.',
              'People can call, WhatsApp, book or get directions while they’re still looking.',
            ],
          },
        ],
      },
      {
        heading: 'Isn’t Instagram or Facebook enough?',
        blocks: [
          {
            p: 'Social media is good for getting discovered and staying in touch. It’s bad at answering practical questions, like what you charge or whether you’re open on Monday, because old posts get buried. Accounts also get restricted sometimes, and there’s not much you can do about it. Many businesses start on social media and add a simple website later.',
          },
        ],
      },
      {
        heading: 'What a good small-business website needs',
        blocks: [
          {
            list: [
              'It works well on a phone, where most people will see it.',
              'It says what you do, where you are and how to reach you, right at the top.',
              'Your services, menu or prices, with real photos.',
              'Buttons to WhatsApp, call, book or get directions.',
              'It loads fast, and Google can read it.',
              'The domain is in your name.',
            ],
          },
        ],
      },
      {
        heading: 'Start small',
        blocks: [
          {
            p: 'You don’t need a big website to start. One page with your main information and contact buttons is often enough for a new business, and you can add pages later. We compare the two in [landing page vs full website](/guides/landing-page-vs-website).',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What’s the cheapest way to get a professional website?',
        a: 'A one-page website, also called a landing page. It says who you are, what you offer, where you are and how to contact you. You can add to it later.',
      },
      {
        q: 'Will a website help me show up on Google Maps?',
        a: 'Your Google Business Profile is what appears on Maps, and linking it to a website with matching details helps Google trust and understand your business. See [how to set up your Google Business Profile](/guides/google-business-profile-malaysia).',
      },
      {
        q: 'Can I update the website myself?',
        a: 'It depends what it’s built with. With WordPress or Wix you can change the text and photos yourself. A custom-coded website usually goes through the developer, so ask what small changes cost before you start. In our care plan they’re included, at RM 150 a month.',
      },
    ],
    related: [
      { label: 'Landing Page, RM 1,000', to: '/#pricing' },
      { label: 'Websites for restaurants & cafés', to: '/services/restaurant-website-design' },
    ],
  },
  {
    ...meta('wordpress-vs-wix-vs-custom'),
    answer:
      'For an online store we’d say WordPress, because you can manage the products, prices and orders yourself. For a landing page or a business website we’d say custom code. It’s the fastest and can look like anything, but changes usually go through a developer. Wix is the quickest way to make a simple site yourself, but the site stays on Wix and you keep paying the subscription.',
    sections: [
      {
        heading: 'WordPress, Wix and custom code compared',
        blocks: [
          {
            table: {
              head: ['', 'WordPress', 'Wix', 'Custom code'],
              rows: [
                ['Edit it yourself', 'Yes', 'Yes, very easy', 'Usually needs a developer'],
                ['Who owns it', 'You, and you can move it to any host', 'Stays on Wix', 'You, and you can host it anywhere'],
                ['Ongoing cost', 'Hosting + domain', 'Wix subscription', 'Hosting (often low) + domain'],
                ['Design freedom', 'High', 'Medium (within Wix)', 'Unlimited'],
                ['Speed', 'Good when built well', 'Okay', 'Excellent'],
                ['Online store', 'Yes (WooCommerce)', 'Yes (Wix plans)', 'Possible, more work'],
                ['Best for', 'Online stores, and sites you edit every week', 'Simple DIY sites', 'Business websites & landing pages'],
              ],
            },
          },
        ],
      },
      {
        heading: 'WordPress',
        blocks: [
          {
            p: 'A large share of all websites run on WordPress. It’s open-source, so you aren’t tied to one company and can change hosting, designers or developers any time. You can update text, photos and prices yourself, and add an online store, bookings or more languages later. It does need regular updates and backups. You can do those yourself or pay for a care plan.',
          },
        ],
      },
      {
        heading: 'Wix',
        blocks: [
          {
            p: 'Wix is a website builder you pay for monthly. It’s easy for beginners, so it’s a reasonable choice if you want to build a simple site yourself. You can’t move a Wix site to another host, though, and you pay the subscription for as long as the site is live. The design and speed are limited to what Wix allows.',
          },
        ],
      },
      {
        heading: 'Custom-coded',
        blocks: [
          {
            p: 'A custom-coded site is built from scratch, often with tools like React and Tailwind CSS. It can look like anything, load very fast and be cheap to host, and there are no plugins to update. Changing the content usually needs a developer, so ask how small changes work and what they cost before you start.',
          },
        ],
      },
      {
        heading: 'Which should you choose?',
        blocks: [
          {
            list: [
              'WordPress, if you’re selling online, or you want to change the pages yourself every week.',
              'Wix, if you want to build a very simple site yourself this weekend.',
              'Custom code, if you want a fast website designed around your business, and you’re happy to send the changes to someone.',
            ],
          },
          {
            p: 'We build landing pages and business websites with React and Tailwind CSS, like this one, and online stores on WordPress. You send us changes on WhatsApp, and small edits are included in our care plan at RM 150 a month.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I move my Wix website to WordPress later?',
        a: 'Not directly. Wix sites can’t be exported to another platform, so moving means rebuilding the site in WordPress (your domain can be moved).',
      },
      {
        q: 'Is WordPress secure?',
        a: 'Yes, if it’s kept updated and backed up, with well-known plugins and decent hosting. Most problems happen on sites nobody has updated for a long time.',
      },
      {
        q: 'Which one is best for SEO?',
        a: 'All three can rank on Google. Speed, content and a complete Google Business Profile matter more than which one you pick.',
      },
    ],
    related: [
      { label: 'Website design in Kuala Lumpur', to: '/services/website-design-kuala-lumpur' },
      { label: 'Websites we’ve built', to: '/work' },
    ],
  },
  {
    ...meta('google-business-profile-malaysia'),
    answer:
      'Create a free Google Business Profile at business.google.com: add your business name, category, location or service area, phone number and website, then verify that you run the business. Google chooses which verification options you get, usually a video, a live video call, a phone or SMS code, or email. Reviews take up to 5 business days. If customers don’t come to you (for example, you work from home), set it up as a service-area business and hide your address.',
    sections: [
      {
        heading: 'What you need before you start',
        blocks: [
          {
            list: [
              'A Google account, ideally one you’ll keep using for the business, not a staff member’s personal account.',
              'Your business name exactly as customers see it on your signage, packaging or social media. Google’s rules don’t allow extra keywords in the name (e.g. “Ali Bakery – Best Cakes KL”), and doing it can get your profile suspended.',
              'A phone number customers can reach, and your opening hours.',
              'Your website, if you have one. A profile that links to a proper website with matching details is easier for Google to trust.',
              'A few real photos of your products, premises or work.',
            ],
          },
        ],
      },
      {
        heading: 'Step by step',
        blocks: [
          {
            list: [
              'Go to business.google.com and sign in, then choose to add your business.',
              'Enter your business name and pick the category that describes your main business as specifically as possible: “Bakery” rather than “Store”.',
              'Answer whether customers can visit you at a staffed location. Say yes only if you have a shop, office or studio open to customers during your hours.',
              'Add your address (if customers visit) and/or the areas you serve: cities, postcodes or regions.',
              'Add your phone number and website.',
              'Verify your business using one of the options Google offers you (see below).',
              'Once verified, finish your profile: hours, photos, services or menu, and a description.',
            ],
          },
        ],
      },
      {
        heading: 'Working from home? Set up a service-area business',
        blocks: [
          {
            p: 'You don’t need a shop to be on Google Maps. If you deliver, travel to customers or work online (a home baker who delivers, a mobile hairdresser, a cleaning service, a freelance designer) you can create a service-area business. Google’s rules say that if you don’t have a storefront where you receive customers, you must hide your address. Your profile then shows the areas you serve instead, and you can add up to 20 of them (for example Kuala Lumpur, Petaling Jaya, Subang Jaya).',
          },
          {
            note: 'Google still asks for your real address during setup to verify you, but it won’t be shown to customers. Virtual offices and addresses you don’t actually operate from aren’t allowed.',
          },
        ],
      },
      {
        heading: 'How verification works',
        blocks: [
          { p: 'Verification proves you really run the business. Google decides which methods you’re offered, based on your business type and details, and you need to verify before you can edit your profile or reply to customers. Options include:' },
          {
            list: [
              'Video recording: a short, continuous video recorded on your phone, usually through Google Maps. New profiles are often asked to verify this way.',
              'Live video call: a Google support agent checks your business with you over video, during your business hours.',
              'Phone or SMS: a code sent to your business number.',
              'Email: a code or link sent to your business email.',
              'Postcard: a code mailed to your address (offered less often).',
            ],
          },
          {
            p: 'For video, Google wants to see three things: where you are (for example the street outside, a nearby sign or your shopfront), your business itself (your equipment, products, tools or workspace), and proof that you manage it (for example unlocking the premises, an employee-only area, or tools only the business would have). Record it in one take. Verification reviews usually take up to 5 business days.',
          },
        ],
      },
      {
        heading: 'How to show up higher',
        blocks: [
          { p: 'Google says local results are based mainly on relevance, distance and prominence. You can’t change how far people are from you, but you can improve the other two:' },
          {
            list: [
              'Fill in everything: categories, services or menu, hours, description and attributes. A complete profile matches more searches.',
              'Add special hours for public holidays like Hari Raya, Chinese New Year and Deepavali, so customers don’t turn up to a closed shop.',
              'Upload real photos regularly, so people can see you’re open and active.',
              'Ask happy customers for reviews, and reply to every review, good or bad, politely.',
              'Link to your website, and keep your name, phone and address exactly the same on your website, profile and social media.',
              'Post updates and offers from time to time.',
            ],
          },
        ],
      },
      {
        heading: 'Link it to a website',
        blocks: [
          {
            p: 'People find you on Maps, then look at your website for the full menu or services, prices and photos before they call. A website with the same business details also helps Google understand who you are. Read more in [Does my small business need a website?](/guides/does-my-business-need-a-website), or see [what a small-business website costs in Malaysia](/guides/website-cost-malaysia).',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a Google Business Profile free?',
        a: 'Yes. Creating, verifying and managing a Google Business Profile is free. Be careful of anyone who calls claiming you must pay Google to stay listed.',
      },
      {
        q: 'Do I need SSM registration to get on Google Maps?',
        a: 'Google doesn’t ask for SSM registration to create a profile. It does need you to prove you operate the business during verification, for example by showing your location, equipment and something that shows you manage it.',
      },
      {
        q: 'Can I have a Google Business Profile if I work from home?',
        a: 'Yes. Set it up as a service-area business and hide your home address. Your profile will show the areas you serve instead.',
      },
      {
        q: 'Why isn’t my business showing on Google Maps yet?',
        a: 'Usually the profile isn’t verified yet, is still under review, or is new and has few reviews and photos. After verification, complete every section, add photos, collect reviews and make sure it links to your website.',
      },
    ],
    related: [
      { label: 'Website design in Kuala Lumpur', to: '/services/website-design-kuala-lumpur' },
      { label: 'Our pricing', to: '/#pricing' },
    ],
    sources: [
      { label: 'Google: Verify your business on Google', url: 'https://support.google.com/business/answer/7107242' },
      { label: 'Google: Sign up for Business Profile (service areas)', url: 'https://support.google.com/business/answer/10514137' },
      { label: 'Google: Guidelines for representing your business', url: 'https://support.google.com/business/answer/3038177' },
      { label: 'Google: Tips to improve your local ranking', url: 'https://support.google.com/business/answer/7091' },
    ],
  },
  {
    ...meta('com-vs-my-vs-com-my-domain'),
    answer:
      'If your customers are mainly in Malaysia, a .com.my or .my domain tells them you’re local; a .com is the most familiar worldwide and works for any business. A .com.my needs an SSM-registered business or company, while .my is also open to individuals with a MyKad. Whichever you choose, register it in your own name, keep it short and easy to spell, and turn on auto-renew.',
    sections: [
      {
        heading: '.com, .my and .com.my compared',
        blocks: [
          {
            table: {
              head: ['', '.com', '.my', '.com.my'],
              rows: [
                ['Who can register', 'Anyone', 'Individuals, businesses and organisations', 'Businesses and companies registered in Malaysia'],
                ['Documents', 'None', 'MyKad (or passport) for individuals; registration documents for businesses', 'SSM registration (e.g. Borang D for a business)'],
                ['How it looks', 'International', 'Malaysian', 'Malaysian and registered'],
                ['Best for', 'Brands selling beyond Malaysia, or if your .my is taken', 'Malaysian brands that want a short address', 'Registered Malaysian businesses'],
              ],
            },
          },
          {
            note: 'Malaysian domains (.my and .com.my) are managed by MYNIC and sold through accredited registrars, who may ask for supporting documents. Check the current requirements with your registrar before you buy.',
          },
        ],
      },
      {
        heading: 'Which one should you choose?',
        blocks: [
          {
            list: [
              '.com.my, if your customers are in Malaysia and you’re registered with SSM.',
              '.my, if you want a shorter Malaysian address or aren’t registered yet.',
              '.com, if you sell overseas or plan to.',
              'If the one you want is taken, try the same name with another ending before you change the name.',
            ],
          },
          {
            p: 'If budget allows, it’s worth registering both your .com and your Malaysian domain and pointing one at the other, so no one else can take your name.',
          },
        ],
      },
      {
        heading: 'How to pick a good domain name',
        blocks: [
          {
            list: [
              'Use your business name, so people can guess it.',
              'Keep it short and easy to say. You’ll be spelling it over the phone.',
              'Avoid hyphens, numbers and unusual spellings that people will get wrong.',
              'Check that the matching Instagram, Facebook or TikTok handle is free.',
              'Make sure it isn’t someone else’s brand name.',
            ],
          },
        ],
      },
      {
        heading: 'Register it in your own name',
        blocks: [
          {
            p: 'Your domain should be registered under your name or your business’s name, with a login you control. If your designer or a former staff member holds it, they control your website and email, and it can be hard to get back. We always register a client’s domain in the client’s name.',
          },
        ],
      },
      {
        heading: 'What a domain costs',
        blocks: [
          {
            p: 'Prices depend on the extension and the registrar, but most common domains cost roughly RM 50–150 a year. First-year promotional prices are often lower than renewal prices, so check the renewal price too. The domain is only the address. You also need hosting for the website itself (see our [website cost guide](/guides/website-cost-malaysia)).',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I register a .com.my without SSM registration?',
        a: 'Generally no. A .com.my is meant for registered Malaysian businesses and companies, so registrars ask for SSM documents. Individuals can register a .my with their MyKad, or any .com.',
      },
      {
        q: 'Does a .my domain help me rank on Google in Malaysia?',
        a: 'Google uses country domains like .my as a signal that a site is aimed at that country, which can help with local searches. A .com can still rank well in Malaysia. Your content, Google Business Profile and reviews matter much more.',
      },
      {
        q: 'Can I change my domain later?',
        a: 'Yes. Point the old domain at the new one with permanent (301) redirects, so visitors and Google rankings carry over, and update your Google Business Profile and social media links.',
      },
      {
        q: 'What happens if my domain expires?',
        a: 'Your website and any email on that domain stop working. There’s usually a short grace period to renew, but after that someone else can register it. Turn on auto-renew and keep your contact email up to date.',
      },
    ],
    related: [
      { label: 'Website cost in Malaysia', to: '/guides/website-cost-malaysia' },
      { label: 'Our pricing', to: '/#pricing' },
    ],
    sources: [
      { label: 'MYNIC: Domain FAQ', url: 'https://mynic.my/resources/domains/faq' },
      { label: 'Shinjiru: supporting documents for .MY domains', url: 'https://www.shinjiru.com.my/blog/supporting-document-requirement-for-my-domain-registration-full-guide/' },
      { label: 'SSM: .COM.MY domain registration', url: 'https://ssm.com.my/Pages/Domain_Registration.aspx' },
      { label: 'Google Search Central: managing multi-regional sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
    ],
  },
  {
    ...meta('landing-page-vs-website'),
    answer:
      'A landing page is a single page that gets visitors to WhatsApp, call or book you. It’s quicker and cheaper to build, and it suits a new business, a single service or a campaign. A full website has separate pages for your services, about and contact. It gives Google more to show in search and suits businesses with several services. Many businesses start with a landing page and add to it later.',
    sections: [
      {
        heading: 'Landing page and business website compared',
        blocks: [
          {
            table: {
              head: ['', 'Landing page', 'Business website'],
              rows: [
                ['Pages', '1 long page', 'Usually 5–8 pages'],
                ['Goal', 'One action (WhatsApp, call, book)', 'Explain everything you do'],
                ['Google', 'Ranks for your name and a few related searches', 'Each page can target its own searches'],
                ['Build time (UPWRD)', 'About 1 week', '3–4 weeks'],
                ['Price (UPWRD)', 'RM 1,000', 'from RM 3,000'],
                ['Best for', 'New businesses, one service, campaigns', 'Established businesses, several services'],
              ],
            },
          },
        ],
      },
      {
        heading: 'Choose a landing page if…',
        blocks: [
          {
            list: [
              'You’re just starting and need something online soon.',
              'You offer one main product or service.',
              'You’re running ads or a promotion and want one clear page to send people to.',
              'Your budget is tight and you’d rather start small.',
            ],
          },
        ],
      },
      {
        heading: 'Choose a full website if…',
        blocks: [
          {
            list: [
              'You offer several services that each deserve their own explanation.',
              'You want to show up on Google for different searches, for example each service or each area you serve.',
              'Customers need more detail before buying: menus, packages, team, case studies or FAQs.',
              'You plan to add more pages, guides or an online store.',
            ],
          },
        ],
      },
      {
        heading: 'What to put on a landing page',
        blocks: [
          { p: 'Roughly in this order:' },
          {
            list: [
              'A headline that says what you do and where, like “Custom cakes in Petaling Jaya”.',
              'A clear button to WhatsApp, call or book, near the top and again at the bottom.',
              'Your main products or services, with prices or “from” prices if you can.',
              'Real photos of your work, products or space.',
              'Reviews or testimonials from real customers.',
              'Location, hours and a map, or the areas you serve.',
              'Answers to the questions people always ask you.',
            ],
          },
        ],
      },
      {
        heading: 'Adding to it later',
        blocks: [
          {
            p: 'When you want more pages, the design, text and photos from your landing page can be reused. You can compare the two on [our price list](/#pricing).',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a landing page rank on Google?',
        a: 'Yes, especially for your business name and a few closely related searches. To show up for many different searches (each service, each area), you’ll want separate pages, which is where a full website helps.',
      },
      {
        q: 'Is a landing page the same as a link-in-bio page?',
        a: 'No. A link-in-bio page is a list of links. A landing page explains your business and shows your work and prices, on your own domain.',
      },
      {
        q: 'How much does a landing page cost in Malaysia?',
        a: 'At UPWRD a landing page is RM 1,000, including the writing. See [what websites cost in Malaysia](/guides/website-cost-malaysia) for market ranges.',
      },
    ],
    related: [
      { label: 'Landing page design', to: '/services/landing-page-design-malaysia' },
      { label: 'Our pricing', to: '/#pricing' },
    ],
  },
  {
    ...meta('restaurant-cafe-website-checklist'),
    answer:
      'Your menu with prices, a map with parking and landmarks, your opening hours, and a way to book or order on WhatsApp. Add real photos of the food and the space, and your halal status if you’re certified. Keep all of it the same as your Google Business Profile.',
    sections: [
      {
        heading: 'What to include',
        blocks: [
          {
            list: [
              'Your menu with prices, readable on a phone.',
              'Address with a Google Maps link, plus parking tips and nearby landmarks or MRT/LRT stations.',
              'Opening hours, including rest days and public holiday hours.',
              'One-tap buttons to WhatsApp, call, reserve or order.',
              'Real photos of your dishes, drinks and space.',
              'How people can pay: cash, cards, DuitNow QR or e-wallets.',
              'Links to your Instagram, TikTok or Facebook, and your delivery app listings.',
            ],
          },
        ],
      },
      {
        heading: 'Put your menu on the page, not in a PDF',
        blocks: [
          {
            p: 'PDF or photo menus are hard to read on a phone: customers have to download, pinch and zoom. A menu written on the page loads faster, can be searched by Google (so someone looking for “nasi lemak near me” can find your dishes), and is easy to update when prices change.',
          },
        ],
      },
      {
        heading: 'Booking and ordering',
        blocks: [
          {
            p: 'The easiest setup for most cafés is a WhatsApp button that opens a pre-filled message: “Hi, I’d like to book a table for 4 on Saturday at 7pm.” If you already use a reservation system, link to it directly. Delivery apps bring in new customers but charge commission on every order, so give your regulars a way to order from you directly too.',
          },
        ],
      },
      {
        heading: 'Details Malaysian diners look for',
        blocks: [
          {
            list: [
              'Halal status. Only show the halal logo if you hold a valid halal certificate from JAKIM or your state religious authority. “Pork-free” or “no pork, no lard” isn’t the same as halal-certified, so describe it accurately.',
              'Parking: it’s often the first question people ask.',
              'Language: a bilingual menu (English with Bahasa Malaysia or Chinese) if that’s what your customers read.',
              'Dietary info: vegetarian options, spice levels and common allergens.',
              'Private events, catering or festive menus, with a way to enquire.',
            ],
          },
        ],
      },
      {
        heading: 'Keep it in sync with Google',
        blocks: [
          {
            p: 'Most diners find you on Google Maps first, then tap through to your website. Make sure your name, address, phone number and hours match exactly on both. If they’re different, customers won’t know which one is right. Here’s [how to set up your Google Business Profile](/guides/google-business-profile-malaysia).',
          },
        ],
      },
      {
        heading: 'Common mistakes',
        blocks: [
          {
            list: [
              'Outdated prices or hours: update them whenever they change, especially around festive seasons.',
              'Huge, slow-loading photos that make the site crawl on mobile data.',
              'No way to contact you without scrolling to the very bottom.',
              'Relying only on Instagram, where your menu and hours get buried under new posts.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I still need a website if I’m on GrabFood or foodpanda?',
        a: 'Delivery apps help people discover you, but they charge commission and you don’t control how you’re shown. A website gives you a place for your full menu, booking and direct orders. More in [Does my business need a website?](/guides/does-my-business-need-a-website).',
      },
      {
        q: 'How much does a restaurant website cost?',
        a: 'At UPWRD, a single-page site is RM 1,000 and a full restaurant website starts from RM 3,000. See our [restaurant & café website service](/services/restaurant-website-design) for what’s included.',
      },
      {
        q: 'Can I update the menu and prices myself?',
        a: 'On a website we build, you send us the new dish or price on WhatsApp and we change it. Small edits like that are included in our care plan, at RM 150 a month.',
      },
    ],
    related: [
      { label: 'Restaurant & café websites', to: '/services/restaurant-website-design' },
    ],
  },
  {
    ...meta('whatsapp-button-website'),
    answer:
      'Use a WhatsApp click-to-chat link: https://wa.me/ followed by your full number in international format, with no plus sign, spaces, dashes or leading zero. For a Malaysian number like 012-345 6789, that’s https://wa.me/60123456789. To pre-fill the message, add ?text= followed by your message, with spaces written as %20. Link a button to it near the top of every page, and test it on your phone before you publish.',
    sections: [
      {
        heading: 'Step 1: write your number the right way',
        blocks: [
          { p: 'WhatsApp asks for your full number in international format, leaving out any zeroes, brackets or dashes. For Malaysia, that means 60 followed by your number without its first 0.' },
          {
            table: {
              head: ['Your number', 'After wa.me/'],
              rows: [
                ['012-345 6789', '60123456789'],
                ['011-2345 6789', '601123456789'],
                ['+60 17-618 2724', '60176182724'],
              ],
            },
          },
          { note: 'The number must have an active WhatsApp account. A landline only works if you’ve set it up on the WhatsApp Business app.' },
        ],
      },
      {
        heading: 'Step 2: pre-fill the message',
        blocks: [
          {
            p: 'A pre-filled message appears in the customer’s text box as soon as the chat opens, so all they have to do is tap send. It saves them working out what to say, and it tells you straight away what they want. Leave blanks for the details only they know:',
          },
          {
            table: {
              head: ['Business', 'Pre-filled message'],
              rows: [
                ['Café: table booking', 'Hi! I’d like to book a table for __ people on __ at __.'],
                ['Bakery: pre-order', 'Hi! I’d like to pre-order: __. Pickup on __ at __.'],
                ['Salon or spa', 'Hi! I’d like to book a __ treatment. Are you free on __?'],
                ['Services', 'Hi! I’d like a quote for __. My budget is around RM __.'],
              ],
            },
          },
          { note: 'Example: https://wa.me/60123456789?text=Hi!%20I%27d%20like%20to%20book%20a%20table' },
          {
            p: 'In the link, spaces become %20, and symbols like & ? # must be encoded too, or the message gets cut off. Most website builders’ WhatsApp buttons do this for you. If yours doesn’t, search for a free “URL encoder”, paste the message in and copy the result after ?text=.',
          },
        ],
      },
      {
        heading: 'Step 3: put the button where people need it',
        blocks: [
          {
            list: [
              'Near the top of your homepage, so nobody has to scroll to find it.',
              'As a small floating button on mobile, in a bottom corner where it doesn’t cover your content.',
              'Next to your menu, price list or each service, with its own message (“Hi, I’m asking about the Signature Facial”). You’ll see straight away which page the enquiry came from.',
              'On your contact page, next to your address and hours.',
            ],
          },
          { p: 'In WordPress, Wix, Shopify or most other builders, add a button and paste your wa.me link as its link address.' },
        ],
      },
      {
        heading: 'Using the WhatsApp Business app? You already have a short link',
        blocks: [
          {
            p: 'The free WhatsApp Business app creates a short link and a QR code for your business automatically. You’ll find them under Tools → Short link, where you can also turn on a default message. The QR code is handy for your counter, tables, flyers and packaging.',
          },
        ],
      },
      {
        heading: 'Test it before you publish',
        blocks: [
          {
            list: [
              'Tap it on an iPhone and an Android phone: the chat should open with your message already typed.',
              'Click it on a computer: it should open WhatsApp Web or the desktop app.',
              'Check the whole message arrives. If it stops early, a symbol wasn’t encoded.',
              'Make sure the number belongs to someone who replies quickly, and set up a greeting and away message in WhatsApp Business for after hours.',
            ],
          },
        ],
      },
      {
        heading: 'Common mistakes',
        blocks: [
          {
            list: [
              'Adding the +, a leading 0 or dashes to the number, which breaks the link.',
              'A “WhatsApp us” button with no message, so customers land in an empty chat and don’t know what to say.',
              'Only putting the button in the footer.',
              'Using a staff member’s personal number. When they leave, your enquiries leave with them.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need the WhatsApp Business app for this?',
        a: 'No. A click-to-chat link works with any WhatsApp number. The free Business app adds useful extras, though: a business profile, greeting and away messages, quick replies and a ready-made short link and QR code.',
      },
      {
        q: 'Can customers change the pre-filled message?',
        a: 'Yes. The message just appears in their text box, and they can edit it or add to it before sending.',
      },
      {
        q: 'Does the link work on a computer?',
        a: 'Yes. WhatsApp says click to chat works on phones and on WhatsApp Web.',
      },
      {
        q: 'Can I see how many people tapped the button?',
        a: 'The link doesn’t come with its own statistics. Your website analytics can count clicks on the button, and giving each page’s button a different message shows you where each enquiry started.',
      },
    ],
    related: [
      { label: 'Restaurant & café websites', to: '/services/restaurant-website-design' },
    ],
    sources: [
      { label: 'WhatsApp Help Center: How to use click to chat', url: 'https://faq.whatsapp.com/5913398998672934/' },
      { label: 'WhatsApp Help Center: How to create short links', url: 'https://faq.whatsapp.com/smba/account-and-profile/how-to-create-short-links/' },
    ],
  },
  {
    ...meta('restaurant-menu-online'),
    answer:
      'Write your menu on a page of your website as normal text, in short sections with a price next to every item, so it reads well on a phone without zooming. Then add it to your Google Business Profile with Google’s menu editor and paste your menu page’s address into the profile’s Menu link field. Point any table QR codes to that same page, so there’s only one menu to update when prices change.',
    sections: [
      {
        heading: 'What’s wrong with a PDF or a photo',
        blocks: [
          {
            p: 'A PDF has to download before anyone can read it, and on a phone it means pinching, zooming and scrolling sideways to find a price. A photo of a menu is worse: the words can’t be searched, copied or translated by the browser, which matters for tourists and expats. A menu written on the page loads quickly, is easy to read and is easy to change.',
          },
        ],
      },
      {
        heading: 'Step 1: build the menu page',
        blocks: [
          {
            list: [
              'Group items the way people order: Coffee, Non-coffee, Pastries, Mains, Desserts.',
              'Give every item a name, a one-line description and a price.',
              'For long menus, add tabs or jump links at the top so people can skip to a section.',
              'Mark halal, vegetarian, spicy and common allergens the same way everywhere.',
              'If you add SST or a service charge, say so on the menu, so the bill isn’t a surprise.',
              'Add a few real photos of bestsellers, compressed so they load quickly on mobile data.',
            ],
          },
        ],
      },
      {
        heading: 'Step 2: add it to Google Maps',
        blocks: [
          {
            p: 'Many people look at your menu on Google Maps before they ever reach your website. Google gives food and drink businesses two ways to add one:',
          },
          {
            list: [
              'The menu editor: on your Business Profile, choose Edit menu, then add sections and items with prices. Google says changes can take 24–48 hours to appear on Maps and Search.',
              'A menu link: under Edit profile → Business information → Contact → Menu link, paste the address of your menu page.',
            ],
          },
          {
            note: 'Google can also turn a photo or PDF of your menu into a menu. It’s experimental, and the whole menu must fit on one page in one photo, so check what it produces before you publish it.',
          },
        ],
      },
      {
        heading: 'Step 3: tell Google which page is your menu',
        blocks: [
          {
            p: 'Websites can include a short piece of hidden code called structured data that describes the business to Google. For restaurants, Google’s local business markup has a “menu” property for your menu page’s address, alongside your cuisine, price range and opening hours. Customers don’t see it, and it doesn’t take a web designer long to add.',
          },
        ],
      },
      {
        heading: 'Step 4: table QR codes',
        blocks: [
          {
            list: [
              'Point the QR code to your menu page, not a PDF.',
              'Make it go straight to your own web address rather than a third-party short link, so it keeps working if you ever change tools.',
              'Print the web address under the code for anyone whose camera won’t scan it.',
            ],
          },
        ],
      },
      {
        heading: 'Keep it up to date',
        blocks: [
          {
            list: [
              'Keep one master menu: update your website first, then Google and your delivery apps.',
              'Add festive and seasonal menus as their own section, and take them down when they end.',
              'Check your Google menu every few months. Customers can add dish photos and names on Maps too.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I just upload my PDF menu to Google?',
        a: 'Yes, Google’s menu editor accepts a photo or PDF. A text menu on your own website is still easier to read on a phone, so link to it as well.',
      },
      {
        q: 'How long does a new menu take to show on Google Maps?',
        a: 'Google says changes made in the menu editor can take 24–48 hours to appear on Maps and Search.',
      },
      {
        q: 'Should I show prices on my menu?',
        a: 'Yes. Prices are one of the first things diners check, and leaving them out usually just means more “how much?” messages on WhatsApp.',
      },
      {
        q: 'Can I update the menu myself?',
        a: 'On a well-built website, yes. We set up menus so owners can change dishes and prices themselves. See our [restaurant & café websites](/services/restaurant-website-design).',
      },
    ],
    related: [
      { label: 'Café & restaurant website checklist', to: '/guides/restaurant-cafe-website-checklist' },
    ],
    sources: [
      { label: 'Google Business Profile Help: About the menu editor', url: 'https://support.google.com/business/answer/9455840' },
      { label: 'Google Search Central: Local business structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' },
    ],
  },
  {
    ...meta('get-more-google-reviews'),
    answer:
      'Get your review link and QR code from your Google Business Profile on a computer (Read reviews → Get more reviews), then ask every customer at the moment they’re happiest: when you hand over their order, at the end of a WhatsApp chat or on the receipt. Reply to every review, good and bad. Don’t offer discounts, freebies or lucky draws for reviews, and don’t only ask happy customers. Google prohibits both and removes reviews that break its rules.',
    sections: [
      {
        heading: 'Why reviews matter on Google Maps',
        blocks: [
          {
            p: 'Google says local results are based mainly on relevance, distance and popularity, and that how well known a business is depends partly on how many reviews it has. In Google’s words, more reviews and positive ratings can help your local ranking. They’re also often the first thing people read after looking at your photos.',
          },
        ],
      },
      {
        heading: 'Step 1: get your review link and QR code',
        blocks: [
          {
            list: [
              'On a computer, go to your Business Profile. Google says review QR codes can only be made in a computer browser, not on a phone.',
              'Choose Read reviews → Get more reviews.',
              'Copy the link, or right-click the QR code and save the image.',
            ],
          },
        ],
      },
      {
        heading: 'Step 2: ask at the right moment',
        blocks: [
          {
            list: [
              'In person, when a customer says they enjoyed something.',
              'On a small card at the counter or on tables, with the QR code.',
              'At the end of a WhatsApp chat, after a delivery, booking or order.',
              'Printed on receipts, or in a thank-you email.',
            ],
          },
          { p: 'Something like this works on WhatsApp:' },
          {
            note: 'Thanks for coming in today! If you have a minute, a Google review would really help a small café like ours: [your review link]',
          },
          { p: 'Ask everyone, including customers you’re not sure about. Google requires it, and a page of only perfect reviews looks suspicious anyway.' },
        ],
      },
      {
        heading: 'Step 3: reply to every review',
        blocks: [
          {
            p: 'Google recommends replying to reviews and keeping replies short. Thank people by name for good reviews. For a bad one, thank them, acknowledge the problem without arguing, and offer to sort it out on WhatsApp or by phone. Other customers will read your reply too.',
          },
        ],
      },
      {
        heading: 'What not to do (it can get reviews removed)',
        blocks: [
          { p: 'Google’s policy for Maps lists these as fake engagement, which is removed:' },
          {
            list: [
              'Offering anything in return for a review: payment, discounts, free drinks, free goods or services. A lucky draw for reviewers counts too.',
              'Only asking happy customers, or discouraging negative reviews.',
              'Offering something in return for changing or removing a review.',
              'Setting staff a target number of reviews to collect, or telling them what reviews should say.',
              'Reviews with a conflict of interest, such as from current or former staff.',
            ],
          },
          { note: 'Google says it removes this kind of content and can suspend or close the accounts involved.' },
        ],
      },
      {
        heading: 'Put your best reviews on your website',
        blocks: [
          {
            p: 'Put a few real reviews on your homepage with the reviewer’s first name. Link to your Google profile so people can read the rest, and swap in newer ones from time to time.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I delete a bad review?',
        a: 'Not because it’s negative. You can report a review that breaks Google’s policies, such as spam or one that’s about a different business. Otherwise, reply calmly and offer to fix the problem.',
      },
      {
        q: 'Can I run a lucky draw for everyone who leaves a review?',
        a: 'No. A prize is an incentive, and Google prohibits offering incentives in exchange for reviews.',
      },
      {
        q: 'Can I make the review QR code on my phone?',
        a: 'No. Google says review QR codes can only be generated in a computer browser. Once you have the link, you can share it from your phone.',
      },
    ],
    related: [
      { label: 'Get your business on Google Maps', to: '/guides/google-business-profile-malaysia' },
      { label: 'Website design in Kuala Lumpur', to: '/services/website-design-kuala-lumpur' },
    ],
    sources: [
      { label: 'Google Business Profile Help: Tips to get more reviews', url: 'https://support.google.com/business/answer/3474122' },
      { label: 'Google Business Profile Help: Create a link or QR code to request reviews', url: 'https://support.google.com/business/answer/16816815' },
      { label: 'Google Maps: Prohibited & restricted content (fake engagement)', url: 'https://support.google.com/contributionpolicy/answer/7400114' },
      { label: 'Google Business Profile Help: Tips to improve your local ranking', url: 'https://support.google.com/business/answer/7091' },
    ],
  },
  {
    ...meta('website-redesign-signs'),
    answer:
      'Your website probably needs a redesign if it’s awkward on a phone, slow to load, shows a “Not secure” warning, still has old information, or makes it hard to see your prices, menu or how to contact you. A quick test: open it on your phone and time how long a stranger takes to find what you sell, what it costs, where you are and how to get in touch. If any of that takes more than a few seconds, start there.',
    sections: [
      {
        heading: 'The 5-second phone test',
        blocks: [
          { p: 'Hand your phone to someone who’s never seen your website and ask them to find:' },
          {
            list: [
              'What you do or sell.',
              'Your prices, menu or packages.',
              'Real photos of your work, products or space.',
              'A way to contact or book you in one tap.',
              'Where you are and when you’re open (or which areas you serve).',
            ],
          },
          { p: 'If they struggle with any of these, so do your customers.' },
        ],
      },
      {
        heading: '8 signs it’s time for a redesign',
        blocks: [
          {
            list: [
              'It’s hard to use on a phone: tiny text, pinch-to-zoom, buttons too close together. Google uses the mobile version of your site for indexing and ranking, so this affects search too.',
              'It’s slow. Test it free on Google’s PageSpeed Insights. Google’s “good” marks are the main content showing within 2.5 seconds, taps responding within 200 milliseconds, and the layout barely jumping as it loads.',
              'Browsers mark it “Not secure”, which means it isn’t using HTTPS.',
              'The information is old: last year’s prices, past promotions, a team member who left, a copyright year from years ago.',
              'The only way to get in touch is a long form, or the contact details are buried at the bottom.',
              'Your menu, price list or catalogue is a PDF or a photo.',
              'Nobody can update it, you don’t have the logins, or you don’t own the domain.',
              'It doesn’t bring in enquiries, and no customer ever mentions it.',
            ],
          },
        ],
      },
      {
        heading: 'Redesign, or just fix it?',
        blocks: [
          { p: 'Not every problem needs a new website. Some fixes take an afternoon:' },
          {
            table: {
              head: ['Problem', 'Quick fix', 'Needs a redesign when…'],
              rows: [
                ['Old prices or hours', 'Update the content', 'Nobody can log in, or a small edit takes weeks'],
                ['Hard to contact', 'Add a [WhatsApp button](/guides/whatsapp-button-website)', 'The layout has nowhere sensible to put it'],
                ['Slow', 'Compress images, remove unused plugins', 'The theme or builder itself is slow'],
                ['“Not secure”', 'Turn on HTTPS (often free from your host)', 'Your host doesn’t support it'],
                ['Broken on phones', 'None', 'Almost always: the layout needs rebuilding'],
              ],
            },
          },
        ],
      },
      {
        heading: 'What to keep when you redesign',
        blocks: [
          {
            list: [
              'Your domain, registered in your own name ([which domain to choose](/guides/com-vs-my-vs-com-my-domain)).',
              'Pages that already bring in Google traffic. If their addresses change, set up 301 redirects from the old addresses to the new ones, as Google recommends.',
              'The link on your Google Business Profile, updated if your homepage address changes.',
              'Your best photos, reviews and anything that already brings in enquiries.',
            ],
          },
        ],
      },
      {
        heading: 'What a redesign costs',
        blocks: [
          {
            p: 'A redesign costs about the same as a new website of the same size, because most of the work is the same. See [what websites cost in Malaysia](/guides/website-cost-malaysia), or our [website redesign service](/services/website-redesign-malaysia) for our fixed prices.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Will a redesign hurt my Google ranking?',
        a: 'It can if page addresses change without redirects, or if pages that rank well are removed. Keep the pages that work and redirect old addresses to the new ones, and you should be fine.',
      },
      {
        q: 'Can I keep my domain and email?',
        a: 'Yes. A redesign changes the website, not the domain. If your email is hosted with the same company as your old website, plan the move so email isn’t interrupted.',
      },
      {
        q: 'How long does a website redesign take?',
        a: 'Roughly 3–4 weeks for a typical business website, depending on how quickly content and feedback come in.',
      },
      {
        q: 'How often should a website be redesigned?',
        a: 'There’s no fixed rule. Keep the content up to date all the time, and redesign when the site fails the phone test above or no longer matches your business.',
      },
    ],
    related: [
      { label: 'Website redesign', to: '/services/website-redesign-malaysia' },
      { label: 'Get a free website check', to: '/#enquire' },
    ],
    sources: [
      { label: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
      { label: 'Google Search Central: Mobile-first indexing best practices', url: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing' },
      { label: 'Google Search Central: Site moves with URL changes', url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      { label: 'Google PageSpeed Insights', url: 'https://pagespeed.web.dev/' },
    ],
  },
]
