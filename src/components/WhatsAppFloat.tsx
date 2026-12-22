import { useEffect, useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '../data/site'

// WhatsApp button, bottom right on every page. It waits until the page has
// been scrolled, because the page headers have their own WhatsApp button.
export default function WhatsAppFloat() {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with UPWRD on WhatsApp"
      className={`fixed bottom-5 right-5 z-[120] grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.4)] transition-[transform,opacity,visibility] duration-300 hover:scale-105 md:bottom-7 md:right-7 ${
        shown ? '' : 'invisible translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  )
}
