import { Fragment } from 'react'
import { useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import GuideList from '../components/GuideList'
import { PicRow, type RowItem } from '../components/Pic'
import { Container, Title, Btn, TextLink, QA, nb } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { servicePages, type ServicePage as Page } from '../data/servicePages'
import { guideMeta } from '../data/guideMeta'
import { SITE_URL, whatsappLink } from '../data/site'

const chihao: RowItem = { id: 'chihao-home', alt: 'Website for Chi Hao, a Chinese restaurant in TTDI', caption: 'Chi Hao 吃好, TTDI', to: '/work' }
const brick: RowItem = { id: 'brick-home', alt: 'Website for The Brick, a steakhouse and wine bar in TTDI', caption: 'The Brick by Justwine, TTDI', to: '/work' }
const virtue: RowItem = { id: 'virtue-home', alt: 'Website for Virtue Trustee, a trust company', caption: 'Virtue Trustee', to: '/work' }

// The pictures at the top of each page: the closest work we have to show.
const pictures: Record<string, RowItem[][]> = {
  'website-design-kuala-lumpur': [[chihao], [virtue]],
  'restaurant-website-design': [
    [{ id: 'chihao-menu', alt: 'Menu page of the Chi Hao website', caption: 'Chi Hao 吃好, TTDI', to: '/work' }],
    [{ id: 'brick-inside', alt: 'Food and event photos on The Brick website', caption: 'The Brick by Justwine, TTDI', to: '/work' }],
  ],
  'spa-salon-website-design': [
    [
      { id: 'ascobeaut-poster', alt: 'Product poster for Asco Beaut', caption: 'Poster for Asco Beaut', to: '/design' },
      { id: 'chihao-phone', alt: 'Chi Hao website on a phone', caption: 'Chi Hao 吃好', to: '/work', ratio: 0.5 },
    ],
    [{ id: 'chihao-rooms', alt: 'Private rooms on the Chi Hao website', caption: 'Room bookings on the Chi Hao website', to: '/work' }],
  ],
  'professional-services-website-design': [[virtue], [{ id: 'virtue-services', alt: 'Services and questions on the Virtue Trustee website', caption: 'Services and common questions', to: '/work' }]],
  'ecommerce-website-malaysia': [
    [{ id: 'butcher-mothersday', alt: 'Mother’s Day banner for an online butcher', caption: 'Banner for an online butcher', to: '/design' }],
    [{ id: 'pigking-boxes', alt: 'PigKing blind boxes', caption: 'PigKing packaging', to: '/design', ratio: 1 }],
  ],
  'website-redesign-malaysia': [[brick], [{ id: 'virtue-about', alt: 'About section of the Virtue Trustee website', caption: 'Virtue Trustee', to: '/work' }]],
  'landing-page-design-malaysia': [
    [
      { id: 'chihao-phone', alt: 'Chi Hao website on a phone', caption: 'Chi Hao 吃好', to: '/work', ratio: 0.5 },
      { id: 'virtue-phone', alt: 'Virtue Trustee website on a phone', caption: 'Virtue Trustee', to: '/work', ratio: 0.5 },
    ],
    [brick],
  ],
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

      <PageHeader title={page.heading} intro={page.intro} pictures={pictures[page.slug] && <PicRow eager groups={pictures[page.slug]} />}>
        <Btn to={whatsappLink(page.whatsapp)}>WhatsApp us</Btn>
        <span>{nb(`${page.price.label}, ${page.price.value}`)}</span>
      </PageHeader>

      <Container className="space-y-20 pb-24 pt-16 md:space-y-32 md:pb-36 md:pt-28">
        <section>
          <Title>{page.includesTitle}</Title>
          <dl className="mt-8 grid gap-x-6 gap-y-8 md:mt-12 md:grid-cols-2 md:gap-y-11 lg:gap-x-20">
            {page.includes.map((item) => (
              <div key={item.title}>
                <dt className="text-[21px] font-medium leading-snug md:text-[23px]">{item.title}</dt>
                <dd className="mt-1.5 max-w-[34em] text-pretty">{nb(item.body)}</dd>
              </div>
            ))}
          </dl>
        </section>

        {page.details && (
          <section className="lg:grid lg:grid-cols-2 lg:gap-24 xl:gap-36">
            <Title className="max-w-[11em]">{page.details.heading}</Title>
            <div className="mt-6 max-w-[34em] space-y-5 text-pretty text-[20px] lg:mt-2">
              {page.details.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        )}

        <section>
          <Title>
            {page.price.label}, {nb(page.price.value)}
          </Title>
          <p className="mt-5 max-w-[36em] text-pretty text-[20px]">
            {nb(page.price.note)} Message us on WhatsApp and we’ll look at what you have now and tell you what we’d do, for free. If you
            go ahead, we agree the price before we start. You pay half to begin and half when it’s finished. See{' '}
            <TextLink to="/#pricing">all our prices</TextLink>.
          </p>
          <Btn to={whatsappLink(page.whatsapp)} className="mt-7">
            WhatsApp us
          </Btn>
        </section>

        <section>
          <Title>Before you ask</Title>
          <div className="mt-8 md:mt-12">
            <QA items={page.faqs} />
          </div>
        </section>

        <section>
          {related.length > 0 && (
            <>
              <Title size="md">Guides that may help</Title>
              <div className="mt-5">
                <GuideList guides={related} />
              </div>
            </>
          )}
          <p className="mt-9 max-w-[42em] text-pretty">
            We also do{' '}
            {others.map((o, i) => (
              <Fragment key={o.slug}>
                {i > 0 && (i === others.length - 1 ? ' and ' : ', ')}
                <TextLink to={`/services/${o.slug}`}>{o.inline}</TextLink>
              </Fragment>
            ))}
            .
          </p>
        </section>
      </Container>
    </>
  )
}
