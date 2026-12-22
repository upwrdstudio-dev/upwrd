import { useState, type FormEvent } from 'react'
import { whatsappLink } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'

const needs = ['A new website', 'Redesign my website', 'Online store', 'Design / social media', 'Not sure yet']

const field =
  'w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-white/60'

const label = 'mb-2 block text-[14px] font-medium text-white/70'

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
      <div className="grid gap-5 sm:grid-cols-2">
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
      <div className="mt-5">
        <label htmlFor="enq-link" className={label}>
          Current website or Instagram <span className="font-normal text-white/35">(optional)</span>
        </label>
        <input id="enq-link" name="link" placeholder="www.yourbusiness.com or @yourbusiness" className={field} />
      </div>

      <fieldset className="mt-6">
        <legend className={label}>What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNeed(n)}
              aria-pressed={need === n}
              className={`rounded-full border px-4 py-2 text-[14px] transition-colors ${
                need === n ? 'border-white bg-white text-ink' : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="enq-notes" className={label}>
          Anything else? <span className="font-normal text-white/35">(optional)</span>
        </label>
        <textarea id="enq-notes" name="notes" rows={3} className={`${field} resize-none`} />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm text-[#FF8A80]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-7 flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 text-[15px] font-medium text-ink transition-colors hover:bg-stone"
      >
        <WhatsAppIcon className="h-4 w-4 text-[#1fa855]" />
        Send on WhatsApp
      </button>
      <p className="mt-3 text-center text-[13px] text-white/40">Opens WhatsApp with your details filled in. Nothing is sent until you tap send.</p>
    </form>
  )
}
