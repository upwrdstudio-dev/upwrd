import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import PageHeader from '../components/PageHeader'
import GuideCard from '../components/GuideCard'
import { Container, Btn, Kicker, Title } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { guides, type Block, type Guide } from '../data/guides'
import { guideMeta } from '../data/guideMeta'
import { SITE_URL, whatsappLink } from '../data/site'

const date = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const linkClass = 'font-medium text-ink underline decoration-accent/50 decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-accent'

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
  if ('p' in block) return <p className="text-[17px] leading-[1.8] text-ink/75">{rich(block.p)}</p>
  if ('note' in block) return <p className="break-words rounded-[14px] bg-stone px-5 py-4 text-[15px] leading-relaxed text-ink/65">{rich(block.note)}</p>
  if ('list' in block)
    return (
      <ul className="space-y-3 text-[17px] leading-[1.75] text-ink/75">
        {block.list.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
            <span>{rich(item)}</span>
          </li>
        ))}
      </ul>
    )
  return (
    <div>
    <p className="mb-2 text-xs text-ink/50 md:hidden">Swipe to see all columns →</p>
    <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
      <table className="w-full min-w-[540px] border-collapse text-left text-[15px]">
        <thead>
          <tr className="bg-ink text-white">
            {block.table.head.map((h, i) => (
              <th key={i} className="px-4 py-3 font-medium first:rounded-l-lg last:rounded-r-lg">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row) => (
            <tr key={row[0]} className="border-b border-ink/10">
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 align-top ${i === 0 ? 'font-medium' : 'text-ink/75'}`}>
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
        image: `${SITE_URL}/brand/upwrd-og.png`,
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


export default function GuidePage() {
  const { slug } = useParams()
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) return <NotFoundPage />
  const others = guideMeta.filter((g) => g.slug !== guide.slug).slice(0, 3)

  return (
    <article>
      <SEO path={`/guides/${guide.slug}`} jsonLd={jsonLd(guide)} />

      <PageHeader
        size="lg"
        crumbs={[{ to: '/', label: 'Home' }, { to: '/guides', label: 'Guides' }, { label: guide.label }]}
        title={guide.title}
        intro={`By UPWRD Studio · Updated ${date(guide.updated)} · ${guide.readMins} min read`}
      />

      <Container className="grid gap-14 border-t border-ink/10 pb-24 pt-12 md:pb-36 md:pt-16 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <Reveal y={16}>
            <div className="rounded-[22px] bg-stone px-6 py-7 md:px-9 md:py-9">
              <Kicker>Short answer</Kicker>
              <p className="mt-4 break-words text-[18px] leading-[1.7] text-ink md:text-[20px]">{guide.answer}</p>
            </div>
          </Reveal>

          {guide.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] md:text-[32px]">{s.heading}</h2>
              <div className="mt-5 space-y-5">
                {s.blocks.map((b, i) => (
                  <BlockView key={i} block={b} />
                ))}
              </div>
            </section>
          ))}

          <section className="mt-14">
            <h2 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] md:text-[32px]">Frequently asked questions</h2>
            <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {guide.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="text-[17px] font-medium">{f.q}</dt>
                  <dd className="mt-2 text-[16px] leading-[1.75] text-ink/65">{rich(f.a)}</dd>
                </div>
              ))}
            </dl>
          </section>

          {guide.sources && (
            <section className="mt-12">
              <h2 className="text-[15px] font-medium text-ink/50">Sources</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {guide.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="break-words text-ink/70 underline decoration-ink/20 underline-offset-4 hover:text-ink">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-[22px] bg-ink text-white lg:sticky lg:top-28">
            <div className="p-7 md:p-8">
              <p className="text-[15px] text-white/50">Need a hand?</p>
              <p className="mt-3 font-display text-[22px] font-semibold leading-snug tracking-[-0.02em]">Get a free check of your website or Instagram: honest advice, no obligation.</p>
              <Btn to={whatsappLink(`Hi UPWRD! I read your guide "${guide.label}" and have a question.`)} variant="light" className="mt-7 w-full">
                Ask on WhatsApp
              </Btn>
              {guide.related.length > 0 && (
                <ul className="mt-7 space-y-2.5 border-t border-white/10 pt-6 text-[15px]">
                  {guide.related.map((r) => (
                    <li key={r.to}>
                      <Link to={r.to} className="text-white/75 underline decoration-white/25 underline-offset-4 hover:text-white">
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </aside>
      </Container>

      <section className="bg-stone py-24 md:py-32">
        <Container>
          <Title>More guides.</Title>
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
            {others.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </Container>
      </section>
    </article>
  )
}
