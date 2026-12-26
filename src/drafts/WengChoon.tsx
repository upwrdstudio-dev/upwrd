import { useEffect, useState, type ReactNode } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { spots, type RackId } from './wengChoonRims'

// A draft for Weng Choon Auto, shown to them by link before they decide. It's
// noindexed and nothing on our own site links to it.
const PATH = '/draft/weng-choon-auto'
const IMG = '/images/draft/weng-choon'
const FONTS = 'https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,400..900&display=swap'

const wa = (text: string) => `https://wa.me/60127229185?text=${encodeURIComponent(text)}`

// The page is built like their racks: orange beams, with things standing on them.
const BEAM = 'relative z-10 h-3 bg-[#CE3F14] shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] md:h-[18px] md:shadow-[inset_0_-5px_0_rgba(0,0,0,0.2)]'
const POST = 'border-[#CE3F14]'
const wide = 'font-extrabold [font-stretch:118%] tracking-[-0.02em]'
const h2 = `${wide} text-balance text-[clamp(32px,4.6vw,64px)] leading-[1.02]`
const wrap = 'mx-auto max-w-[1480px] px-3 md:px-8'
const button = 'inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-[6px] px-6 text-[17px] font-bold transition-colors md:text-[18px]'

const racks: { id: RackId; name: string; said: string; alt: string }[] = [
  { id: 'a', name: 'Sport rim', said: 'sport rim', alt: 'Rak sport rim di kedai, empat tingkat' },
  { id: 'b', name: 'BMW', said: 'BMW', alt: 'Rak rim BMW di kedai, empat tingkat' },
  { id: 'c', name: 'Mercedes-Benz', said: 'Mercedes-Benz', alt: 'Rak rim Mercedes-Benz di kedai, empat tingkat' },
]
const rimCount = racks.reduce((n, r) => n + spots[r.id].length, 0)

const shops = [
  { name: 'Cheras', img: 'cheras', w: 1000, h: 587, lines: ['15, Jalan Perdana 4', 'Taman Segar Perdana, Batu 9', '43200 Cheras, Selangor'], map: 'Weng Choon Auto Service & Tyre, 15 Jalan Perdana 4, Taman Segar Perdana, 43200 Cheras' },
  { name: 'Kajang', img: 'kajang', w: 1000, h: 587, lines: ['2-G, Jalan Reko Sentral 6', 'Reko Sentral', '43000 Kajang, Selangor'], map: 'Weng Choon Auto Services & Tyre Kajang, Jalan Reko Sentral 6, 43000 Kajang' },
  { name: 'Gombak', img: 'gombak', w: 1000, h: 587, lines: ['2, Jalan SG 1/5', 'Taman Sri Gombak', '68100 Batu Caves, Selangor'], map: 'Weng Choon Sport Rim-Gombak, 2 Jalan SG 1/5, Taman Sri Gombak, 68100 Batu Caves' },
]

// A rim from their rack, rolling along the beam until it stops as an O. It
// turns exactly as far as a wheel that size would over the same distance.
function RollingO({ rim, from, delay }: { rim: string; from: number; delay: number }) {
  const still = useReducedMotion()
  const size = 0.79
  return (
    <motion.img
      src={`${IMG}/rim/${rim}.webp`}
      alt=""
      width={360}
      height={360}
      className="relative z-20 mx-[0.012em] mb-[-0.01em] block shrink-0"
      style={{ width: `${size}em`, height: `${size}em` }}
      initial={still ? false : { x: `${from}em`, rotate: (from / (Math.PI * size)) * 360 }}
      animate={{ x: '0em', rotate: 0 }}
      transition={{ duration: 1.6, delay, ease: [0.16, 0.7, 0.25, 1] }}
    />
  )
}

const Letters = ({ children }: { children: ReactNode }) => <span className="block leading-[0.75]">{children}</span>

function Racks() {
  const [picked, setPicked] = useState<{ rack: RackId; n: number }>({ rack: 'a', n: 4 })
  const [car, setCar] = useState('')
  const still = useReducedMotion()

  // The WhatsApp message carries a link back to the same rim, so the shop
  // sees which one the customer means.
  useEffect(() => {
    const [, rack, n] = /^([abc])(\d+)$/.exec(new URLSearchParams(window.location.search).get('rim') ?? '') ?? []
    if (!rack || !spots[rack as RackId][Number(n) - 1]) return
    setPicked({ rack: rack as RackId, n: Number(n) })
    document.getElementById(`rack-${rack}`)?.scrollIntoView({ block: 'start', inline: 'center' })
  }, [])

  const id = `${picked.rack}${picked.n}`
  const rackName = racks.find((r) => r.id === picked.rack)!.said
  const message = `Hai Weng Choon, saya nak tanya rim ${picked.n} di rak ${rackName}.${car.trim() ? ` Kereta saya ${car.trim()}.` : ''} Ada saiz apa, dan berapa harganya?\n\nhttps://upwrdstudio.com${PATH}?rim=${id}`

  return (
    <section id="rim" className="!scroll-mt-[-2rem] pt-16 md:pt-28">
      <div className={`${wrap} mb-8 grid gap-4 md:mb-12 md:grid-cols-[1.3fr_1fr] md:items-end`}>
        <h2 className={h2}>Tekan rim yang anda suka</h2>
        <p className="max-w-[30em] text-[17px] text-black/70 md:justify-self-end md:text-[19px]">Ini rak sebenar di kedai kami. Ada {rimCount} rim yang boleh ditekan di sini, dan banyak lagi di kedai.</p>
      </div>

      <div className="mx-auto max-w-[1480px] md:px-8">
        <div className={BEAM} />
        <div className={`flex snap-x snap-mandatory scroll-px-3 overflow-x-auto [scrollbar-width:none] md:overflow-visible md:border-r-[16px] ${POST}`}>
          {racks.map((rack) => {
            const here = rack.id === picked.rack
            const spot = here ? spots[rack.id][picked.n - 1] : null
            return (
              <div key={rack.id} id={`rack-${rack.id}`} className={`w-[88vw] max-w-[480px] shrink-0 snap-start border-l-[12px] last:w-[calc(88vw+12px)] last:max-w-[492px] last:border-r-[12px] md:w-auto md:last:w-auto md:last:max-w-none md:max-w-none md:flex-1 md:border-l-[16px] md:last:border-r-0 ${POST}`}>
                <div className="relative">
                  <img src={`${IMG}/rack-${rack.id}.webp`} alt={rack.alt} width={960} height={1200} className="block aspect-[4/5] w-full object-cover" />
                  <svg aria-hidden="true" viewBox="0 0 100 125" className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${here ? 'opacity-100' : 'opacity-0'}`}>
                    <mask id={`dim-${rack.id}`}>
                      <rect width="100" height="125" fill="#fff" />
                      {spot && <ellipse cx={spot[0]} cy={spot[1]} rx={spot[2] + 0.6} ry={spot[3] + 0.6} transform={`rotate(${spot[4]} ${spot[0]} ${spot[1]})`} fill="#000" />}
                    </mask>
                    <rect width="100" height="125" fill="#000" opacity="0.52" mask={`url(#dim-${rack.id})`} />
                    {spot && <ellipse cx={spot[0]} cy={spot[1]} rx={spot[2] + 0.9} ry={spot[3] + 0.9} transform={`rotate(${spot[4]} ${spot[0]} ${spot[1]})`} fill="none" stroke="#fff" strokeWidth="1" />}
                  </svg>
                  {spots[rack.id].map(([x, y, rx, ry, tilt], i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Rim ${i + 1}, rak ${rack.said}`}
                      aria-pressed={here && picked.n === i + 1}
                      onClick={() => setPicked({ rack: rack.id, n: i + 1 })}
                      className="absolute rounded-[50%] outline-offset-2 transition-shadow focus-visible:outline focus-visible:outline-4 focus-visible:outline-white md:hover:shadow-[0_0_0_3px_rgba(255,255,255,0.9)]"
                      style={{ left: `${x - rx}%`, top: `${((y - ry) / 125) * 100}%`, width: `${rx * 2}%`, height: `${((ry * 2) / 125) * 100}%`, rotate: `${tilt}deg` }}
                    />
                  ))}
                  {/* A paper sign hung on the beam, like the ones in the shop. */}
                  <p className="pointer-events-none absolute bottom-3 left-3 bg-white px-3 py-1.5 text-[15px] font-bold shadow-[0_2px_6px_rgba(0,0,0,0.35)] md:text-[17px]">{rack.name}</p>
                </div>
              </div>
            )
          })}
        </div>
        <div className={BEAM} />
      </div>

      {/* The rim they picked. On a phone it stays at the bottom while the racks are on screen. */}
      <div className="sticky bottom-0 z-30 bg-[#E4E5E3] lg:static">
        <div className={`${wrap} !px-3 md:!px-8`}>
          <div className={`md:border-x-[16px] ${POST}`}>
            <div className="flex items-end gap-4 overflow-hidden pt-3 md:px-5 lg:gap-8 lg:px-8 lg:pt-8">
              <motion.img
                key={id}
                src={`${IMG}/rim/${id}.webp`}
                alt={`Rim ${picked.n} dari rak ${rackName}`}
                width={360}
                height={360}
                className="block h-[84px] w-[84px] shrink-0 lg:h-[176px] lg:w-[176px]"
                initial={still ? false : { x: '-160%', rotate: -183 * 2 }}
                animate={{ x: '0%', rotate: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 0.8, 0.3, 1] }}
              />
              <div className="flex min-w-0 flex-1 flex-col gap-2 pb-2.5 lg:flex-row lg:items-end lg:gap-5 lg:pb-7">
                <p aria-live="polite" className="lg:mr-auto lg:pb-1">
                  <span className={`${wide} text-[22px] leading-none lg:block lg:text-[44px]`}>Rim {picked.n}</span>
                  <span className="ml-2 text-[15px] text-black/70 lg:ml-0 lg:mt-2 lg:block lg:text-[19px]">Rak {rackName}</span>
                </p>
                <label className="flex items-center gap-2 lg:block">
                  <span className="shrink-0 text-[15px] font-medium lg:mb-1.5 lg:block lg:text-[16px]">Kereta anda</span>
                  <input
                    value={car}
                    onChange={(e) => setCar(e.target.value)}
                    maxLength={40}
                    placeholder="Contoh: Myvi"
                    className="h-10 w-full min-w-0 rounded-[6px] border border-black/45 bg-white px-3 text-[16px] placeholder:text-black/55 focus:border-black focus:outline-none focus:ring-1 focus:ring-black lg:h-[54px] lg:w-[240px]"
                  />
                </label>
                <a href={wa(message)} target="_blank" rel="noreferrer" className={`${button} hidden bg-[#121212] text-white hover:bg-black/75 lg:inline-flex`}>
                  <WhatsAppIcon className="h-5 w-5" />
                  Tanya harga rim ini
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1480px] md:px-8">
          <div className={BEAM} />
        </div>
        <div className="px-3 py-2.5 md:px-8 lg:hidden">
          <a href={wa(message)} target="_blank" rel="noreferrer" className={`${button} !min-h-[50px] w-full bg-[#121212] text-white`}>
            <WhatsAppIcon className="h-5 w-5" />
            Tanya harga rim ini
          </a>
        </div>
      </div>
    </section>
  )
}

const range = (from: number, to: number, step: number) => Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step)
const sizes = { lebar: range(145, 315, 10), profil: range(25, 80, 5), rim: range(12, 22, 1) }

function SizeSelect({ label, value, options, onChange, before = '' }: { label: string; value: number; options: number[]; onChange: (n: number) => void; before?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[15px] font-medium md:text-[16px]">{label}</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`${wide} h-[68px] w-full cursor-pointer appearance-none rounded-[6px] bg-white pl-3 pr-7 text-[26px] text-[#121212] focus:outline-none focus-visible:ring-4 focus-visible:ring-black md:h-[88px] md:pl-5 md:pr-10 md:text-[38px]`}
        >
          {options.map((o) => (
            <option key={o} value={o} className="text-[18px]">
              {before}
              {o}
            </option>
          ))}
        </select>
        <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute right-2.5 top-1/2 h-2 w-3 -translate-y-1/2 md:right-4">
          <path d="M1 1.5l5 5 5-5" fill="none" stroke="#121212" strokeWidth="2" />
        </svg>
      </span>
    </label>
  )
}

function Tyres() {
  const [size, setSize] = useState({ lebar: 185, profil: 55, rim: 15 })
  const [qty, setQty] = useState(4)
  const [turns, setTurns] = useState(0)
  const still = useReducedMotion()
  const label = `${size.lebar}/${size.profil} R${size.rim}`
  const set = (part: Partial<typeof size>) => {
    setSize((s) => ({ ...s, ...part }))
    setTurns((t) => t + 1)
  }

  return (
    <section id="tayar" className="!scroll-mt-[-2rem] overflow-hidden bg-[#CE3F14] text-white">
      <div className={`${wrap} grid items-center gap-9 !px-5 pb-16 pt-12 md:gap-16 md:!px-8 md:py-28 lg:grid-cols-[1fr_1.05fr]`}>
        <motion.svg
          viewBox="-200 -200 400 400"
          role="img"
          aria-label={`Tayar dengan saiz ${label} di tepinya`}
          className="w-[88%] max-w-[560px] justify-self-center lg:w-full lg:max-w-[600px]"
          animate={{ rotate: still ? 0 : turns * 360 }}
          transition={{ duration: 1.3, ease: [0.2, 0.75, 0.2, 1] }}
        >
          <defs>
            <radialGradient id="wall" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="186">
              <stop offset="0.6" stopColor="#151515" />
              <stop offset="0.8" stopColor="#2b2b2b" />
              <stop offset="1" stopColor="#141414" />
            </radialGradient>
            <path id="arc-top" d="M -143 0 A 143 143 0 0 1 143 0" />
            <path id="arc-bottom" d="M -162 0 A 162 162 0 0 0 162 0" />
          </defs>
          <circle r="198" fill="#0d0d0d" />
          <circle r="194" fill="none" stroke="#CE3F14" strokeWidth="8" strokeDasharray="2.6 11.4" opacity="0.55" />
          <circle r="187" fill="url(#wall)" />
          <circle r="178" fill="none" stroke="#000" strokeWidth="1.5" />
          <circle r="126" fill="none" stroke="#000" strokeWidth="2.5" />
          <circle r="121" fill="#080808" />
          <image href={`${IMG}/tyre-rim.webp`} x="-115" y="-115" width="230" height="230" />
          <g fill="#fff" style={{ fontFamily: "'Mona Sans'", fontStretch: '125%', fontWeight: 900 }} textAnchor="middle">
            <text fontSize="21" letterSpacing="4">
              <textPath href="#arc-top" startOffset="50%">WENG CHOON</textPath>
            </text>
            <text fontSize="28" letterSpacing="2">
              <textPath href="#arc-bottom" startOffset="50%">{label}</textPath>
            </text>
          </g>
        </motion.svg>

        <div>
          <h2 className={h2}>Cari tayar ikut saiz</h2>
          <p className="mt-5 max-w-[30em] text-[18px] md:text-[20px]">Saiz tertulis di tepi tayar anda. Pilih nombor yang sama di sini, kemudian tanya harganya. Kami ada tayar Toyo dan Dunlop.</p>
          <div className="mt-8 grid grid-cols-3 gap-2.5 md:gap-4">
            <SizeSelect label="Lebar" value={size.lebar} options={sizes.lebar} onChange={(lebar) => set({ lebar })} />
            <SizeSelect label="Profil" value={size.profil} options={sizes.profil} onChange={(profil) => set({ profil })} before="/" />
            <SizeSelect label="Rim" value={size.rim} options={sizes.rim} onChange={(rim) => set({ rim })} before="R" />
          </div>
          <fieldset className="mt-6">
            <legend className="mb-2 text-[15px] font-medium md:text-[16px]">Berapa biji?</legend>
            <div className="flex gap-2.5">
              {[1, 2, 4].map((n) => (
                <button key={n} type="button" aria-pressed={qty === n} onClick={() => setQty(n)} className={`h-12 w-16 rounded-[6px] border-2 text-[19px] font-bold transition-colors ${qty === n ? 'border-white bg-white text-[#121212]' : 'border-white/70 hover:bg-white/15'}`}>
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          <a href={wa(`Hai Weng Choon, berapa harga tayar ${label}, ${qty} biji?`)} target="_blank" rel="noreferrer" className={`${button} mt-8 w-full bg-[#121212] text-white hover:bg-black/75 sm:w-auto`}>
            <WhatsAppIcon className="h-5 w-5" />
            Tanya harga {label}
          </a>
        </div>
      </div>
    </section>
  )
}

export default function WengChoon() {
  useEffect(() => {
    if (!window.location.search && !window.location.hash) window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SEO path={PATH} />
      <Helmet>
        <meta name="theme-color" content="#CE3F14" />
        <link rel="stylesheet" href={FONTS} />
      </Helmet>
      <div lang="ms" className="min-h-screen overflow-x-clip bg-[#E4E5E3] font-['Mona_Sans'] text-[17px] leading-[1.45] text-[#121212] antialiased">
        <p className="bg-[#121212] px-4 py-2 text-center text-[13px] text-white md:text-[14px]">
          Draf oleh <a href="https://upwrdstudio.com" className="font-semibold underline underline-offset-2">UPWRD Studio</a>. Laman ini belum dilancarkan.
        </p>

        <header className="sticky top-0 z-40 bg-[#E4E5E3]">
          <div className={`${wrap} flex h-14 items-center justify-between md:h-[72px]`}>
            <nav aria-label="Menu" className="flex gap-5 text-[16px] font-semibold md:gap-9 md:text-[18px]">
              <a href="#rim" className="py-2 hover:underline hover:underline-offset-4">Rim</a>
              <a href="#tayar" className="py-2 hover:underline hover:underline-offset-4">Tayar</a>
              <a href="#kedai" className="py-2 hover:underline hover:underline-offset-4">Kedai</a>
            </nav>
            <a href={wa('Hai Weng Choon, saya nak tanya tentang rim dan tayar.')} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-[#121212] px-4 text-[15px] font-bold text-white transition-colors hover:bg-black/75 md:h-12 md:px-5 md:text-[17px]">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              WhatsApp
            </a>
          </div>
        </header>

        <section className={wrap}>
          <div className={`border-x-[12px] pt-6 md:border-x-[16px] md:pt-14 ${POST}`}>
            <h1 aria-label="Weng Choon" className="font-black [font-stretch:125%] text-[length:var(--name)] tracking-[-0.035em] [--name:20.4vw] md:flex md:items-end md:justify-between md:px-[1.2vw] md:[--name:10.9vw] lg:[--name:min(11.4vw,173px)]">
              <span aria-hidden="true" className="block px-1.5 md:px-0">
                <Letters>WENG</Letters>
              </span>
              <span aria-hidden="true" className={`${BEAM} block md:hidden`} />
              <span aria-hidden="true" className="flex items-end px-1.5 pt-7 md:px-0 md:pt-0">
                <Letters>CH</Letters>
                <RollingO rim="a4" from={9} delay={0.15} />
                <RollingO rim="a9" from={11} delay={0.4} />
                <Letters>N</Letters>
              </span>
            </h1>
            <div className={BEAM} />

            <div className="grid lg:grid-cols-[1.15fr_1fr]">
              <div className="flex flex-col justify-center px-3 py-8 md:px-10 md:py-14">
                <p className={`${wide} text-balance text-[clamp(28px,3.5vw,50px)] leading-[1.05]`}>Rim dan tayar di Cheras, Kajang dan Gombak</p>
                <p className="mt-4 max-w-[27em] text-[17px] text-black/75 md:mt-6 md:text-[20px]">Tekan rim yang anda suka dalam gambar rak kami, kemudian tanya saiz dan harganya di WhatsApp.</p>
                <div className="mt-6 flex gap-2.5 md:mt-9 md:gap-3">
                  <a href="#rim" className={`${button} flex-1 bg-[#CE3F14] text-white hover:bg-[#A9310D] sm:flex-none`}>Pilih rim</a>
                  <a href="#tayar" className={`${button} flex-1 border-2 border-[#121212] hover:bg-[#121212] hover:text-white sm:flex-none`}>Cari tayar</a>
                </div>
              </div>
              <div className={`grid grid-cols-2 border-t-[12px] md:border-t-[16px] lg:border-l-[16px] lg:border-t-0 ${POST}`}>
                <img src={`${IMG}/aisle.webp`} alt="Lorong di antara dua rak penuh dengan rim" width={900} height={1350} className="block aspect-[3/4] h-full w-full object-cover" />
                <img src={`${IMG}/aisle-2.webp`} alt="Rim baharu dalam kotak di sepanjang rak" width={900} height={1350} className={`block aspect-[3/4] h-full w-full border-l-[12px] object-cover md:border-l-[16px] ${POST}`} />
              </div>
            </div>
          </div>
          <div className={BEAM} />
        </section>

        <Racks />

        <div className="h-16 md:h-28" />
        <Tyres />

        <section id="kedai" className={`!scroll-mt-[-2rem] ${wrap} py-16 md:py-28`}>
          <h2 className={`${h2} mb-10 md:mb-14`}>Tiga kedai di Selangor</h2>
          <div className={`md:grid md:grid-cols-3 md:border-r-[16px] ${POST}`}>
            {shops.map((shop) => (
              <div key={shop.name} className={`mb-12 flex flex-col last:mb-0 md:mb-0 md:border-l-[16px] ${POST}`}>
                <div>
                  <img loading="lazy" src={`${IMG}/${shop.img}.webp`} alt={`Kedai Weng Choon di ${shop.name}`} width={shop.w} height={shop.h} className="block aspect-[1000/587] h-auto w-full object-cover" />
                </div>
                <div className={BEAM} />
                <div className="pt-5 md:px-6 md:pb-8 md:pt-6">
                  <h3 className={`${wide} text-[28px] leading-none md:text-[34px]`}>{shop.name}</h3>
                  <p className="mt-3 text-[17px] text-black/75 md:text-[18px]">
                    {shop.lines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </p>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.map)}`} target="_blank" rel="noreferrer" className="mt-2 inline-block py-2 text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-[#CE3F14] md:text-[18px]">
                    Buka Google Maps
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="bg-[#121212] text-white">
          <div className={`${wrap} flex flex-col gap-8 !px-5 py-12 md:flex-row md:items-end md:justify-between md:!px-8 md:py-16`}>
            <div>
              <p className={`${wide} max-w-[17em] text-[22px] leading-[1.15] md:text-[28px]`}>Weng Choon Auto Services & Tyre Sdn. Bhd.</p>
              <a href="https://www.facebook.com/wengchoonauto/" target="_blank" rel="noreferrer" className="mt-4 inline-block py-1 text-white/85 underline underline-offset-4 hover:text-white">
                Facebook
              </a>
            </div>
            <div>
              <p className="mb-3 text-white/85">Tak pasti kedai mana? Tanya kami dulu.</p>
              <a href={wa('Hai Weng Choon, saya nak tanya tentang rim dan tayar.')} target="_blank" rel="noreferrer" className={`${button} bg-[#CE3F14] text-white hover:bg-[#A9310D]`}>
                <WhatsAppIcon className="h-5 w-5" />
                012-722 9185
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
