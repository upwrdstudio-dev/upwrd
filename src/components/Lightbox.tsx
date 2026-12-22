import { useEffect, useRef } from 'react'
import { lockScroll } from '../lib/scroll'
import type { DesignItem } from '../data/designItems'
import { Pic, ratioOf } from './Pic'

type LightboxProps = {
  items: DesignItem[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

const SWIPE = 50

// Full-screen view of one design. Arrow keys, swipe or the buttons move
// between pieces; Escape or a click outside closes it.
export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const startX = useRef(0)
  const open = index !== null
  const item = open ? items[index] : null
  const go = (step: number) => index !== null && onNavigate((index + step + items.length) % items.length)

  useEffect(() => {
    if (!open) return
    const el = ref.current
    if (el && !el.open) el.showModal()
    lockScroll(true)
    return () => {
      lockScroll(false)
      el?.close()
    }
  }, [open])

  if (!item) return null

  const btn = 'h-11 px-3 text-[17px] font-medium transition-opacity hover:opacity-70'
  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current
        if (Math.abs(dx) > SWIPE) go(dx < 0 ? 1 : -1)
      }}
      aria-label={item.title}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink p-0 text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-2 py-2 md:px-5">
          <div>
            <button type="button" className={btn} onClick={() => go(-1)}>
              Previous
            </button>
            <button type="button" className={btn} onClick={() => go(1)}>
              Next
            </button>
          </div>
          <button type="button" className={btn} onClick={onClose}>
            Close
          </button>
        </div>
        <div className="grid min-h-0 flex-1 place-items-center px-5" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div className="w-full overflow-hidden rounded-lg md:rounded-xl" style={{ maxWidth: `min(92vw, calc((100dvh - 140px) * ${ratioOf(item.id).toFixed(3)}))` }}>
            <Pic key={item.id} id={item.id} alt={item.title} sizes="92vw" eager />
          </div>
        </div>
        <p className="px-5 py-5 text-[16px] md:px-8">{item.title}</p>
      </div>
    </dialog>
  )
}
