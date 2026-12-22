import { useState, type FormEvent } from 'react'
import { whatsappLink } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'

const needs = ['A new website', 'Redesign my website', 'Online store', 'Design / social media', 'Not sure yet']

const field =
  'w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink/40 outline-none transition-colors focus:border-accent'

const label = 'mb-1.5 block text-[13px] font-medium text-ink/80'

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
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-white p-6 text-ink shadow-2xl shadow-black/30 md:p-8">
      <p className="text-xl font-semibold">Get your free website check</p>
      <p className="mt-1 text-sm text-ink/60">We reply on WhatsApp within 1 working day.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
      <div className="mt-4">
        <label htmlFor="enq-link" className={label}>
          Current website or Instagram <span className="font-normal text-ink/45">(optional)</span>
        </label>
        <input id="enq-link" name="link" placeholder="www.yourbusiness.com or @yourbusiness" className={field} />
      </div>

      <fieldset className="mt-5">
        <legend className={label}>What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNeed(n)}
              aria-pressed={need === n}
              className={`rounded-full border px-4 py-2 text-[13px] transition-colors ${
                need === n ? 'border-accent bg-accent text-white' : 'border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="enq-notes" className={label}>
          Anything else? <span className="font-normal text-ink/45">(optional)</span>
        </label>
        <textarea id="enq-notes" name="notes" rows={3} className={`${field} resize-none`} />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm text-[#C62828]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-[#062B16] transition-colors hover:bg-[#1fbe5b]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Send on WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-ink/50">Opens WhatsApp with your details filled in. Nothing is sent until you tap send.</p>
    </form>
  )
}
