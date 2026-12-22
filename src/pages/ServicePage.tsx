import { Fragment } from 'react'
import { useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import GuideList from '../components/GuideList'
import { PicRow, type RowItem } from '../components/Pic'
import { Container, Split, Title, Btn, TextLink, QA, nb } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { servicePages, type ServicePage as Page } from '../data/servicePages'
import { guideMeta } from '../data/guideMeta'
import { SITE_URL, whatsappLink } from '../data/site'

const chihao: RowItem = { id: 'chihao-home', alt: 'Website for Chi Hao, a Chinese restaurant in TTDI', caption: 'Chi Hao 吃好, TTDI', to: '/work' }
const brick: RowItem = { id: 'brick-home', alt: 'Website for The Brick, a steakhouse and wine bar in TTDI', caption: 'The Brick by Justwine, TTDI', to: '/work' }
const virtue: RowItem = { id: 'virtue-home', alt: 'Website for Virtue Trustee, a trust company', caption: 'Virtue Trustee', to: '/work' }
const ondeh: RowItem = { id: 'ondeh-home', alt: 'Ondeh Bakehouse practice website', caption: 'Ondeh Bakehouse, a practice site for a made-up bakery', to: '/concepts/ondeh-bakehouse' }
const halia: RowItem = { id: 'halia-home', alt: 'Halia House practice website', caption: 'Halia House, a practice site for a made-up spa', to: '/concepts/halia-house' }
const northline: RowItem = { id: 'northline-home', alt: 'Northline Advisory practice website', caption: 'Northline Advisory, a practice site for a made-up firm', to: '/concepts/northline-advisory' }

// The pictures at the top of each page: the closest work we have to show.
const pictures: Record<string, RowItem[][]> = {
  'website-design-kuala-lumpur': [[chihao], [virtue]],
  'restaurant-website-design': [
    [{ id: 'chihao-menu', alt: 'Menu page of the Chi Hao website', caption: 'Chi Hao 吃好, TTDI', to: '/work' }],
    [{ id: 'brick-inside', alt: 'Food and event photos on The Brick website', caption: 'The Brick by Justwine, TTDI', to: '/work' }],
  ],
  'spa-salon-website-design': [[halia], [{ id: 'ascobeaut-poster', alt: 'Product poster for Asco Beaut', caption: 'Asco Beaut poster', to: '/design', ratio: 0.8 }]],
  'professional-services-website-design': [[virtue], [northline]],
  'ecommerce-website-malaysia': [[ondeh], [{ id: 'ondeh-phone', alt: 'Ondeh Bakehouse on a phone', ratio: 0.5 }, { id: 'pigking-boxes', alt: 'PigKing blind boxes', ratio: 0.9 }]],
  'website-redesign-malaysia': [[brick], [{ id: 'virtue-about', alt: 'About section of the Virtue Trustee website', caption: 'Virtue Trustee', to: '/work' }]],
  'landing-page-design-malaysia': [[ondeh], [halia]],
  'social-media-design-malaysia': [
    [
      { id: 'ascobeaut-poster', alt: 'Product poster for Asco Beaut', to: '/design' },
      { id: 'pigking-packaging', alt: 'PigKing blind box', to: '/design' },
    ],
    [
      { id: 'ecofoya-sofa', alt: 'Sofa promotion for Eco Foya', to: '/design' },
      { id: 'pigking-promo', alt: 'PigKing blind box poster', to: '/design' },
      { id: 'ecofoya-mattress', alt: 'Mattress poster for Eco Foya', to: '/design' },
    ],
  ],
}

function jsonLd(page: Page) {
  const url = `${SITE_URL}/services/${page.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.label,
        description: page.intro,
        url,
        areaServed: [
          { '@type': 'City', name: 'Kuala Lumpur' },
          { '@type': 'State', name: 'Selangor' },
          { '@type': 'Country', name: 'Malaysia' },
        ],
        provider: { '@type': 'ProfessionalService', name: 'UPWRD Studio', url: SITE_URL },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: page.label, item: url },
        ],
      },
    ],
  }
}

export default function ServicePage() {
  const { slug } = useParams()
  const page = servicePages.find((p) => p.slug === slug)
  if (!page) return <NotFoundPage />

  const others = servicePages.filter((p) => p.slug !== page.slug)
  const related = (page.guides ?? []).map((s) => guideMeta.find((g) => g.slug === s)).filter((g) => g !== undefined)

  return (
    <>
      <SEO path={`/services/${page.slug}`} jsonLd={jsonLd(page)} />

      <PageHeader crumbs={[{ to: '/', label: 'Home' }, { to: '/#pricing', label: 'Services' }, { label: page.label }]} title={page.heading} intro={page.intro}>
        <Btn to={whatsappLink(page.whatsapp)}>WhatsApp us</Btn>
        <span>
          {page.price.label}, <span className="font-medium">{page.price.value}</span>
        </span>
      </PageHeader>

      {pictures[page.slug] && (
        <Container>
          <PicRow eager groups={pictures[page.slug]} />
        </Container>
      )}

      <div className="space-y-16 py-16 md:space-y-28 md:py-28">
        <Split title={page.includesTitle}>
          <dl className="border-t border-ink">
            {page.includes.map((item) => (
              <div key={item.title} className="grid gap-x-6 gap-y-1 border-b border-ink/15 py-4 md:grid-cols-8 md:py-5">
                <dt className="text-[18px] font-medium leading-snug md:col-span-3">{item.title}</dt>
                <dd className="max-w-[34em] text-[17px] leading-relaxed text-ink/80 md:col-span-5">{nb(item.body)}</dd>
              </div>
            ))}
          </dl>
        </Split>

        {page.details && (
          <Split title={page.details.heading}>
            <div className="max-w-[36em] space-y-5 text-pretty text-[18px] leading-[1.65] text-ink/85 lg:pt-1.5">
              {page.details.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Split>
        )}

        <Split title="Price">
          <div className="max-w-[36em] lg:pt-1.5">
            <p className="text-[26px] font-medium leading-snug tracking-[-0.012em] [font-stretch:108%] md:text-[32px]">
              {page.price.label}, {page.price.value}
            </p>
            <p className="mt-2 text-[17px] text-ink/70">{nb(page.price.note)}</p>
            <p className="mt-5 text-[18px] leading-[1.65] text-ink/85">
              Message us on WhatsApp and we’ll look at what you have now and tell you what we’d do. If you want to go ahead, you get a
              fixed quote, half to start and half when it’s finished, with three rounds of revisions included.{' '}
              <TextLink to="/#pricing">All prices</TextLink>
            </p>
          </div>
        </Split>

        <Split title="Questions">
          <QA items={page.faqs} />
        </Split>

        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-6">
          <Title className="lg:col-span-4">Read more</Title>
          <div className="lg:col-span-8">
            {related.length > 0 && <GuideList guides={related} />}
            <p className="mt-6 max-w-[40em] text-[17px] leading-relaxed text-ink/80">
              We also do{' '}
              {others.map((o, i) => (
                <Fragment key={o.slug}>
                  {i > 0 && (i === others.length - 1 ? ' and ' : ', ')}
                  <TextLink to={`/services/${o.slug}`}>{o.inline}</TextLink>
                </Fragment>
              ))}
              .
            </p>
          </div>
        </Container>
      </div>
    </>
  )
}
