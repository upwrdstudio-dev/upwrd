import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import GuideList from '../components/GuideList'
import { Container, Title, TextLink } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { guides, type Block, type Guide } from '../data/guides'
import { guideMeta } from '../data/guideMeta'
import { SITE_URL, whatsappLink } from '../data/site'

const date = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const linkClass = 'underline decoration-ink/30 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'

// Turns "[label](/path)" in guide copy into links: internal paths use the
// router, full URLs open in a new tab.
function rich(text: string) {
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/)
  if (parts.length === 1) return text
  return parts.map((part, i) => {
    if (i % 3 === 0) return part
    if (i % 3 === 2) return null
    const to = parts[i + 1]
    return to.startsWith('/') ? (
      <Link key={i} to={to} className={linkClass}>
        {part}
      </Link>
    ) : (
      <a key={i} href={to} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {part}
      </a>
    )
  })
}

function BlockView({ block }: { block: Block }) {
  if ('p' in block) return <p>{rich(block.p)}</p>
  if ('note' in block) return <p className="break-words text-[16px] leading-relaxed text-ink/70">{rich(block.note)}</p>
  if ('list' in block)
    return (
      <ul className="list-disc space-y-2.5 pl-5 marker:text-ink/50">
        {block.list.map((item) => (
          <li key={item} className="pl-1">
            {rich(item)}
          </li>
        ))}
      </ul>
    )
  return (
    <div>
      <p className="mb-2 text-[15px] text-ink/65 md:hidden">Swipe the table to see every column.</p>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <table className="w-full min-w-[540px] border-collapse text-left text-[16px] leading-snug">
          <thead>
            <tr className="border-b border-ink">
              {block.table.head.map((h, i) => (
                <th key={i} className="py-3 pr-5 align-bottom font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-ink/15">
                {row.map((cell, i) => (
                  <td key={i} className={`py-3 pr-5 align-top ${i === 0 ? 'font-medium' : ''}`}>
                    {rich(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function jsonLd(g: Guide) {
  const url = `${SITE_URL}/guides/${g.slug}`
  const org = { '@type': 'Organization', name: 'UPWRD Studio', url: SITE_URL, logo: `${SITE_URL}/brand/upwrd-app-icon.png` }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: g.title,
        description: g.summary,
        url,
        mainEntityOfPage: url,
        datePublished: g.published,
        dateModified: g.updated,
        image: `${SITE_URL}/og/upwrd.jpg`,
        author: org,
        publisher: org,
      },
      {
        '@type': 'FAQPage',
        mainEntity: g.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: g.label, item: url },
        ],
      },
    ],
  }
}

const h2 = 'text-[24px] font-medium leading-tight tracking-[-0.012em] [font-stretch:108%] md:text-[30px]'

export default function GuidePage() {
  const { slug } = useParams()
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) return <NotFoundPage />
  const others = guideMeta.filter((g) => g.slug !== guide.slug).slice(0, 4)

  return (
    <article>
      <SEO path={`/guides/${guide.slug}`} jsonLd={jsonLd(guide)} />

      <PageHeader
        size="lg"
        crumbs={[{ to: '/', label: 'Home' }, { to: '/guides', label: 'Guides' }, { label: guide.label }]}
        title={guide.title}
        intro={guide.answer}
      />

      <Container className="grid gap-12 pb-20 md:pb-32 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 text-[18px] leading-[1.7] text-ink/90 lg:col-span-7">
          <p className="border-t border-ink pt-4 text-[15px] text-ink/65">
            UPWRD Studio, updated {date(guide.updated)}. {guide.readMins} minute read.
          </p>

          {guide.sections.map((s) => (
            <section key={s.heading} className="mt-10 md:mt-12">
              <h2 className={h2}>{s.heading}</h2>
              <div className="mt-4 space-y-5">
                {s.blocks.map((b, i) => (
                  <BlockView key={i} block={b} />
                ))}
              </div>
            </section>
          ))}

          <section className="mt-12 md:mt-14">
            <h2 className={h2}>Other questions</h2>
            <dl className="mt-5 space-y-6">
              {guide.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold leading-snug">{f.q}</dt>
                  <dd className="mt-1.5">{rich(f.a)}</dd>
                </div>
              ))}
            </dl>
          </section>

          {guide.sources && (
            <section className="mt-12 text-[16px] leading-relaxed">
              <h2 className="font-semibold">Sources</h2>
              <ul className="mt-2 space-y-1">
                {guide.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={`break-words ${linkClass}`}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="border-t border-ink pt-4 text-[17px] leading-relaxed">
            <p>
              Not sure how this applies to your business? <TextLink to={whatsappLink(`Hi UPWRD! I read your guide "${guide.label}" and have a question.`)}>Ask us on WhatsApp</TextLink>. We’ll also look at
              your website or Instagram for free.
            </p>
            {guide.related.length > 0 && (
              <ul className="mt-6 space-y-2">
                {guide.related.map((r) => (
                  <li key={r.to}>
                    <TextLink to={r.to}>{r.label}</TextLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Title size="md" className="mt-14">
            More guides
          </Title>
          <div className="mt-5">
            <GuideList guides={others} />
          </div>
        </aside>
      </Container>
    </article>
  )
}
