import { Fragment } from 'react'
import { useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader, { Room } from '../components/PageHeader'
import GuideList from '../components/GuideList'
import { PicRow, type RowItem } from '../components/Pic'
import { ArrowLink, Container, Title, Btn, TextLink, QA, nb } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { servicePages, type ServicePage as Page } from '../data/servicePages'
import { guideMeta } from '../data/guideMeta'
import { SITE_URL, whatsappLink } from '../data/site'

const chihao: RowItem = { id: 'chihao-home', alt: 'Website for Chi Hao, a Chinese restaurant in TTDI', caption: 'Chi Hao 吃好, TTDI', to: '/work' }
const brick: RowItem = { id: 'brick-home', alt: 'Website for The Brick, a steakhouse and wine bar in TTDI', caption: 'The Brick by Justwine, TTDI', to: '/work' }
const virtue: RowItem = { id: 'virtue-home', alt: 'Website for Virtue Trustee, a trust company', caption: 'Virtue Trustee', to: '/work' }

// The pictures at the top of each page: the closest work we have to show.
const pictures: Record<string, RowItem[][]> = {
  'website-development-malaysia': [[brick], [chihao]],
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

      <Container className="space-y-24 pb-24 pt-16 md:space-y-40 md:pb-40 md:pt-32">
        <section>
          <Title>{page.includesTitle}</Title>
          <dl className="mt-9 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-5 lg:grid-cols-3">
            {page.includes.map((item) => (
              <div key={item.title} className="rounded-card bg-fog p-7 md:p-9">
                <dt className="display-sm text-[21px] md:text-[24px]">{item.title}</dt>
                <dd className="mt-3 text-pretty text-ink/70">{nb(item.body)}</dd>
              </div>
            ))}
          </dl>
        </section>

        {page.table && (
          <section>
            <Title className="max-w-[14em]">{page.table.heading}</Title>
            <p className="mt-5 max-w-[34em] text-pretty text-ink/75 md:mt-6 md:text-[20px]">{page.table.intro}</p>
            {/* On phones each row stacks: what it is, what it costs, whether you need it. */}
            <div className="mt-9 rounded-card bg-fog md:mt-12">
              <table className="block w-full text-left leading-snug md:table md:text-[18px]">
                <thead className="hidden text-ink/60 md:table-header-group">
                  <tr>
                    {page.table.head.map((h, i) => (
                      <th key={i} scope="col" className="px-8 pb-2 pt-9 font-medium first:pl-10">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="block space-y-6 px-7 pt-8 md:table-row-group">
                  {page.table.rows.map((row) => {
                    const total = row[0].startsWith('Total')
                    return (
                      <tr key={row[0]} className="block align-top md:table-row">
                        {row.map((cell, i) => (
                          <td
                            key={i}
                            className={`block md:table-cell md:px-8 md:py-4 md:first:pl-10 md:last:pr-10 ${
                              i === 0 ? 'text-pretty md:w-[42%]' : i === 1 ? 'mt-1' : 'mt-1 text-pretty text-ink/65 empty:hidden md:mt-0 md:text-ink'
                            } ${i < 2 && (total || i === 1) ? 'font-semibold' : 'font-medium'} ${i === 1 ? 'text-accent' : ''}`}
                          >
                            {cell && nb(cell)}
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {page.table.note && <p className="max-w-[44em] px-7 pb-8 pt-7 text-ink/70 md:pt-4 md:px-10 md:pb-10">{nb(page.table.note)}</p>}
            </div>
          </section>
        )}

        {page.details && (
          <section className="grid gap-x-10 gap-y-6 lg:grid-cols-[1fr_1.1fr]">
            <Title className="max-w-[10em]">{page.details.heading}</Title>
            <div className="max-w-[34em] space-y-5 text-pretty text-ink/75 md:text-[20px] lg:pt-2">
              {page.details.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        )}

        <section className="relative isolate overflow-hidden rounded-card bg-night p-7 text-white md:p-14">
          <Room door lazy className="inset-0 -z-10" />
          <div className="lg:max-w-[62%]">
            <h2 className="md:text-[20px]">{page.price.label}</h2>
            <p className="display mt-1 text-[clamp(38px,10.4vw,54px)] lg:text-[clamp(56px,5.6vw,96px)]">{nb(page.price.value)}</p>
            <p className="mt-6 max-w-[34em] text-pretty text-white/75">
              {nb(page.price.note)} Message us on WhatsApp and we’ll look at what you have now and tell you what we’d do, for free. If you
              go ahead, we agree the price before we start. You pay half to begin and half when it’s finished.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Btn to={whatsappLink(page.whatsapp)}>WhatsApp us</Btn>
              <ArrowLink to="/#pricing">All our prices</ArrowLink>
            </div>
          </div>
        </section>

        <section className="grid gap-x-10 gap-y-9 lg:grid-cols-[1fr_1.35fr]">
          <Title className="max-w-[8em]">Before you ask</Title>
          <QA items={page.faqs} />
        </section>

        <section>
          {related.length > 0 && (
            <>
              <Title size="md">Guides that may help</Title>
              <div className="mb-10 mt-7 md:mb-14">
                <GuideList guides={related} />
              </div>
            </>
          )}
          <p className="max-w-[44em] text-pretty text-ink/75">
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
