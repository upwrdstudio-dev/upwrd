import { useState, type FormEvent } from 'react'
import { whatsappLink } from '../data/site'

const needs = ['A new website', 'Redesign my website', 'Online store', 'Design / social media', 'Not sure yet']

const field =
  'mt-1.5 w-full rounded-none border-0 bg-white px-4 py-3 text-[19px] text-ink outline-none focus:shadow-[inset_0_0_0_2px_#2450F0] focus-visible:outline-none'

const label = 'block text-[18px]'

// "Free website check" form. There's no backend: submitting composes a
// WhatsApp message with the details and opens it, because owners reply on
// WhatsApp far more reliably than by email.
export default function EnquiryForm() {
  const [need, setNeed] = useState(needs[0])
  const [error, setError] = useState<string | null>(null)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const business = String(data.get('business') ?? '').trim()
    const link = String(data.get('link') ?? '').trim()
    const notes = String(data.get('notes') ?? '').trim()

    if (!name || !business) {
      setError('Please add your name and business name.')
      return
    }
    setError(null)

    const details = [
      `Name: ${name}`,
      `Business: ${business}`,
      link && `Current website / Instagram: ${link}`,
      `Looking for: ${need}`,
      notes && `Notes: ${notes}`,
    ].filter(Boolean)
    const message = `Hi UPWRD! I'd like a free website check.\n\n${details.join('\n')}`

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className={label}>
            Your name
          </label>
          <input id="enq-name" name="name" autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="enq-business" className={label}>
            Business name
          </label>
          <input id="enq-business" name="business" autoComplete="organization" className={field} />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="enq-link" className={label}>
          Current website or Instagram (optional)
        </label>
        <input id="enq-link" name="link" className={field} />
      </div>

      <fieldset className="mt-6">
        <legend className={`${label} mb-2.5`}>What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNeed(n)}
              aria-pressed={need === n}
              className={`border border-ink px-4 py-2 text-[18px] transition-colors ${need === n ? 'bg-ink text-white' : 'hover:bg-white/50'}`}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="enq-notes" className={label}>
          Anything else? (optional)
        </label>
        <textarea id="enq-notes" name="notes" rows={3} className={`${field} resize-none`} />
      </div>

      {error && (
        <p role="alert" className="mt-4 font-medium">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-7 inline-flex h-[54px] items-center justify-center bg-accent px-7 text-[19px] font-medium text-white transition-colors duration-200 hover:bg-ink"
      >
        Send on WhatsApp
      </button>
      <p className="mt-4 text-[17px]">This opens WhatsApp with your details typed in. Nothing is sent until you press send there.</p>
    </form>
  )
}
