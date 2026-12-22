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
                className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-medium text-ink transition-colors hover:text-accent md:text-base"
              >
                {f.q}
                <span className="relative grid h-5 w-5 shrink-0 place-items-center text-accent" aria-hidden="true">
                  <span className="absolute h-[1.5px] w-3.5 bg-current" />
                  <span className={`absolute h-3.5 w-[1.5px] bg-current transition-transform duration-300 ${isOpen ? 'rotate-90 opacity-0' : ''}`} />
                </span>
              </button>
            </H>
            {/* Grid-rows trick animates height without measuring. */}
            <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <div className="pb-5 pr-10 text-[15px] leading-[1.8] text-ink/65">{f.a}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
