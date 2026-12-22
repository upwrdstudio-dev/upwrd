import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import PageBanner from '../components/PageBanner'
import GuideCard from '../components/GuideCard'
import { Container, Btn, Photo } from '../components/ui'
import NotFoundPage from './NotFoundPage'
import { guides, type Block, type Guide } from '../data/guides'
import { guideMeta } from '../data/guideMeta'
import { fallbackGuideImage, guideImages } from '../data/pageImages'
import { SITE_URL, whatsappLink } from '../data/site'
import { photo } from '../lib/images'

const date = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const linkClass = 'font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent'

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
  if ('p' in block) return <p className="text-base leading-[1.85] text-ink/75">{rich(block.p)}</p>
  if ('note' in block) return <p className="break-words rounded-xl bg-sand px-5 py-4 text-sm leading-relaxed text-ink/65">{rich(block.note)}</p>
  if ('list' in block)
    return (
      <ul className="space-y-3 text-base leading-[1.75] text-ink/75">
        {block.list.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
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
  const img = guideImages[guide.slug] ?? fallbackGuideImage

  return (
    <article>
      <SEO path={`/guides/${guide.slug}`} jsonLd={jsonLd(guide)} />

      <PageBanner
        compact
        image={img.base}
        imageAlt={img.alt}
        title={guide.title}
        intro={`By UPWRD Studio · Updated ${date(guide.updated)} · ${guide.readMins} min read`}
        crumbs={[{ to: '/', label: 'Home' }, { to: '/guides', label: 'Guides' }, { label: guide.label }]}
      />

      <Container className="grid gap-14 py-16 md:py-20 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <Reveal y={16}>
            <div className="rounded-xl border-l-4 border-accent bg-sand px-6 py-6 md:px-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Short answer</p>
              <p className="mt-3 break-words text-[17px] leading-[1.8] text-ink md:text-lg">{guide.answer}</p>
            </div>
          </Reveal>

          {guide.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="text-[22px] font-semibold leading-snug md:text-[26px]">{s.heading}</h2>
              <div className="mt-5 space-y-5">
                {s.blocks.map((b, i) => (
                  <BlockView key={i} block={b} />
                ))}
              </div>
            </section>
          ))}

          <section className="mt-14">
            <h2 className="text-[22px] font-semibold leading-snug md:text-[26px]">Frequently asked questions</h2>
            <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {guide.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="mt-2 text-[15px] leading-[1.8] text-ink/70">{rich(f.a)}</dd>
                </div>
              ))}
            </dl>
          </section>

          {guide.sources && (
            <section className="mt-12">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/50">Sources</h2>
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
          <div className="overflow-hidden rounded-2xl bg-ink text-white lg:sticky lg:top-24">
            <div className="aspect-[16/10] overflow-hidden">
              <Photo base={photo('coffee-bar')} alt="A small café counter" sizes="(min-width: 1024px) 30vw, 100vw" className="h-full w-full object-cover" />
            </div>
            <div className="p-7">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent-soft">Need a hand?</p>
              <p className="mt-3 text-lg font-semibold leading-snug">Get a free check of your website or Instagram: honest advice, no obligation.</p>
              <Btn to={whatsappLink(`Hi UPWRD! I read your guide "${guide.label}" and have a question.`)} className="mt-6 w-full">
                Ask on WhatsApp
              </Btn>
              {guide.related.length > 0 && (
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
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

      <section className="bg-sand py-16 md:py-20">
        <Container>
          <h2 className="text-[24px] font-semibold md:text-[30px]">
            More <span className="text-accent">guides</span>
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {others.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </Container>
      </section>
    </article>
  )
}
