import { useState, type FormEvent } from 'react'
import { whatsappLink } from '../data/site'

const needs = ['A new website', 'Redesign my website', 'Online store', 'Design / social media', 'Not sure yet']

const field =
  'w-full border-b border-white/60 bg-transparent pb-2.5 pt-1 text-[18px] text-white placeholder:text-white/60 outline-none transition-colors focus:border-white focus:shadow-[0_1px_0_0_#fff] focus-visible:outline-none'

const label = 'block text-[15px] text-white/90'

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
    <form onSubmit={onSubmit} noValidate className="text-white">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className={label}>
            Your name
          </label>
          <input id="enq-name" name="name" placeholder="e.g. Aisyah" autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="enq-business" className={label}>
            Business name
          </label>
          <input id="enq-business" name="business" placeholder="e.g. Kopi Corner" autoComplete="organization" className={field} />
        </div>
      </div>
      <div className="mt-7">
        <label htmlFor="enq-link" className={label}>
          Current website or Instagram (optional)
        </label>
        <input id="enq-link" name="link" placeholder="www.yourbusiness.com or @yourbusiness" className={field} />
      </div>

      <fieldset className="mt-7">
        <legend className={`${label} mb-3`}>What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNeed(n)}
              aria-pressed={need === n}
              className={`border px-3.5 py-2 text-[15px] transition-colors ${
                need === n ? 'border-white bg-white text-accent' : 'border-white/60 text-white hover:border-white'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-7">
        <label htmlFor="enq-notes" className={label}>
          Anything else? (optional)
        </label>
        <textarea id="enq-notes" name="notes" rows={3} className={`${field} resize-none`} />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-[16px] font-medium">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-9 inline-flex h-[52px] items-center justify-center bg-white px-7 text-[17px] font-medium text-ink transition-colors hover:bg-ink hover:text-white"
      >
        Send on WhatsApp
      </button>
      <p className="mt-3 text-[15px] text-white/90">This opens WhatsApp with your details filled in. Nothing is sent until you press send there.</p>
    </form>
  )
}
