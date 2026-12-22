import { useState, type ReactNode } from 'react'

type Item = { q: string; a: ReactNode }

// FAQ list: bordered rows with a plus/minus, one open at a time.
export default function Accordion({ items, headingLevel = 'h3' }: { items: Item[]; headingLevel?: 'h3' | 'h4' }) {
  const [open, setOpen] = useState<number | null>(0)
  const H = headingLevel

  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q}>
            <H className="m-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] font-medium tracking-[-0.01em] text-ink transition-colors hover:text-ink/70 md:text-[19px]"
              >
                {f.q}
                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-ink" aria-hidden="true">
                  <span className="absolute h-[1.5px] w-3 bg-current" />
                  <span className={`absolute h-3 w-[1.5px] bg-current transition-transform duration-300 ${isOpen ? 'rotate-90 opacity-0' : ''}`} />
                </span>
              </button>
            </H>
            {/* Grid-rows trick animates height without measuring. */}
            <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <div className="max-w-2xl pb-7 pr-12 text-[16px] leading-[1.75] text-ink/60">{f.a}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
