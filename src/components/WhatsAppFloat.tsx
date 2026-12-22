import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '../data/site'

// Always-reachable WhatsApp button, bottom right on every page.
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with UPWRD on WhatsApp"
      className="fixed bottom-5 right-5 z-[120] grid h-[52px] w-[52px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 md:bottom-7 md:right-7"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  )
}
