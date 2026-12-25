import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import ConceptShell from './ConceptShell'
import { useDemoAction } from './useDemoAction'
import { EASE_OUT } from '../lib/motion'

const IMG = '/images/concepts/sebelas'
const FONTS =
  'https://fonts.googleapis.com/css2?family=Special+Gothic+Expanded+One&family=Special+Gothic:wght@400;500;600&display=swap'

// Palette: chilli red, charcoal, white and a pale ash.
const C = { red: '#C62F17', coal: '#161413', ash: '#F2F0ED' }

const display = "font-['Special_Gothic_Expanded_One'] font-normal tracking-[-0.02em]"
const wrap = 'mx-auto max-w-[1360px] px-5 md:px-10'

type Dish = { name: string; note?: string; price: number; img?: string }

const menu: { name: string; dishes: Dish[] }[] = [
  {
    name: 'From the grill',
    dishes: [
      { name: 'Chicken skewers', note: 'Charred peppers and three sauces', price: 38, img: 'skewers' },
      { name: 'Tiger prawns', note: 'Lemon and bay leaf', price: 52, img: 'prawns' },
      { name: 'Striploin, 250g', note: 'Sliced, with black pepper', price: 96, img: 'beef' },
      { name: 'Beef ribs', note: 'Six hours, then a sticky soy glaze', price: 118, img: 'ribs' },
      { name: 'Salmon', note: 'Lime and wilted greens', price: 58, img: 'salmon' },
    ],
  },
  {
    name: 'Small plates',
    dishes: [
      { name: 'Grilled beef salad', note: 'Chilli and red onion', price: 34, img: 'plates' },
      { name: 'Corn', note: 'Butter and sambal', price: 18 },
      { name: 'Smoked aubergine', note: 'Sesame and spring onion', price: 22 },
      { name: 'Cucumber', note: 'Vinegar and peanuts', price: 14 },
    ],
  },
  {
    name: 'Rice and greens',
    dishes: [
      { name: 'Grill rice', note: 'Prawns, lemon and parsley, for two', price: 42, img: 'rice' },
      { name: 'Coconut rice', price: 8 },
      { name: 'Kailan', note: 'Garlic and oyster sauce', price: 20 },
      { name: 'Charred cabbage', note: 'Anchovy butter', price: 24 },
    ],
  },
  {
    name: 'Sweets and drinks',
    dishes: [
      { name: 'Brownie', note: 'Vanilla ice cream and hot caramel', price: 26, img: 'sundae' },
      { name: 'Lime and mint soda', price: 16, img: 'lime' },
      { name: 'Grilled pineapple', note: 'Coconut ice', price: 20 },
      { name: 'Iced calamansi tea', price: 12 },
    ],
  },
]

// The floor plan. x and y are the middle of each table, in % of the room.
type Table = { n: number; seats: number; x: number; y: number; where: string }
const tables: Table[] = [
  { n: 1, seats: 2, x: 10, y: 17, where: 'by the window' },
  { n: 2, seats: 2, x: 28, y: 17, where: 'by the window' },
  { n: 3, seats: 2, x: 46, y: 17, where: 'by the window' },
  { n: 4, seats: 2, x: 64, y: 17, where: 'by the window' },
  { n: 5, seats: 4, x: 86, y: 17, where: 'in the window corner' },
  { n: 6, seats: 4, x: 13, y: 50, where: 'at the end of the grill' },
  { n: 7, seats: 4, x: 87, y: 50, where: 'at the end of the grill' },
  { n: 8, seats: 4, x: 13, y: 83, where: 'along the back wall' },
  { n: 9, seats: 4, x: 34, y: 83, where: 'along the back wall' },
  { n: 10, seats: 6, x: 58, y: 83, where: 'along the back wall' },
  { n: 11, seats: 8, x: 85, y: 83, where: 'in the back corner' },
]
const WIDTH: Record<number, string> = { 2: '12%', 4: '16%', 6: '20%', 8: '24%' }

const slots = ['5.30pm', '6pm', '6.30pm', '7pm', '7.30pm', '8pm', '8.30pm', '9pm']

/** The next seven days we're open. Mondays are closed. */
function useOpenDays() {
  return useMemo(() => {
    const out: { key: string; day: string; date: number; month: string; seed: number }[] = []
    const d = new Date()
    while (out.length < 7) {
      d.setDate(d.getDate() + 1)
      if (d.getDay() === 1) continue
      const part = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-GB', o)
      out.push({ key: d.toDateString(), day: part({ weekday: 'short' }), date: d.getDate(), month: part({ month: 'short' }), seed: d.getDate() })
    }
    return out
  }, [])
}

const pill = 'h-11 rounded-full px-4 text-[16px] font-medium transition-colors'

function Booking({ onBook }: { onBook: (text: string) => void }) {
  const days = useOpenDays()
  const [people, setPeople] = useState(4)
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState(4)
  const [picked, setPicked] = useState<number | null>(null)

  // Made-up bookings, the same ones every time for a given day and time.
  const taken = (t: Table) => (t.n * 5 + days[day].seed * 3 + slot * 2) % 7 < 2
  const fits = (t: Table) => t.seats >= people && t.seats <= people + 2
  const free = (t: Table) => fits(t) && !taken(t)

  const table = tables.find((t) => t.n === picked && free(t))
  const left = tables.filter(free).length
  const d = days[day]
  const when = `${d.day} ${d.date} ${d.month}, ${slots[slot]}`
  const guests = people === 1 ? '1 person' : `${people} people`

  const choice = (on: boolean) => (on ? 'bg-white text-[#161413]' : 'bg-white/10 text-white hover:bg-white/20')

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-14">
      <div className="space-y-8">
        <fieldset>
          <legend className="mb-3 text-[17px] text-white/70">How many of you?</legend>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button key={n} type="button" aria-pressed={people === n} onClick={() => setPeople(n)} className={`h-11 w-11 rounded-full text-[17px] font-medium transition-colors ${choice(people === n)}`}>
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-[17px] text-white/70">Which day? We’re closed on Mondays.</legend>
          <div className="grid max-w-[440px] grid-cols-7 gap-1.5">
            {days.map((x, i) => (
              <button key={x.key} type="button" aria-pressed={day === i} aria-label={`${x.day} ${x.date} ${x.month}`} onClick={() => setDay(i)} className={`rounded-2xl py-2.5 text-center transition-colors ${choice(day === i)}`}>
                <span className="block text-[14px] opacity-75">{x.day}</span>
                <span className="block text-[20px] font-medium leading-tight">{x.date}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-[17px] text-white/70">What time?</legend>
          <div className="flex max-w-[440px] flex-wrap gap-2">
            {slots.map((s, i) => (
              <button key={s} type="button" aria-pressed={slot === i} onClick={() => setSlot(i)} className={`${pill} ${choice(slot === i)}`}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div>
        <div className="relative aspect-[1/1.08] w-full rounded-[20px] bg-white/[0.06] sm:aspect-[16/11] md:rounded-[28px]">
          <span className="absolute left-1/2 top-0 h-1.5 w-[70%] -translate-x-1/2 rounded-b-full bg-white/40" aria-hidden="true" />
          <div
            className={`${display} absolute left-1/2 top-1/2 grid h-[13%] w-[46%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[15px] text-white md:text-[22px]`}
            style={{ background: C.red, boxShadow: '0 0 70px 6px rgba(226,74,32,.45)' }}
          >
            The grill
          </div>
          {tables.map((t) => {
            const isFree = free(t)
            const on = table?.n === t.n
            const look = on ? 'bg-[#C62F17] text-white' : isFree ? 'bg-white text-[#161413] hover:bg-[#FFD9CC]' : 'bg-white/10 text-white/45'
            const chair = on ? 'bg-[#C62F17]' : isFree ? 'bg-white/80' : 'bg-white/10'
            const state = isFree ? 'free' : taken(t) ? 'taken' : t.seats < people ? 'too small' : 'too big'
            const chairs = (
              <>
                {Array.from({ length: t.seats / 2 }, (_, i) => (
                  <span key={i} className={`h-1.5 w-[18px] rounded-full transition-colors md:h-2 md:w-7 ${chair}`} />
                ))}
              </>
            )
            return (
              <button
                key={t.n}
                type="button"
                disabled={!isFree}
                aria-pressed={on}
                aria-label={`Table ${t.n}, seats ${t.seats}, ${t.where}, ${state}`}
                onClick={() => setPicked(t.n)}
                className="absolute flex h-[21%] -translate-x-1/2 -translate-y-1/2 flex-col gap-1 md:gap-1.5"
                style={{ left: `${t.x}%`, top: `${t.y}%`, width: WIDTH[t.seats] }}
              >
                <span className="flex justify-around">{chairs}</span>
                <span className={`grid w-full flex-1 place-content-center rounded-[10px] text-center transition-colors md:rounded-[16px] ${look}`}>
                  <span className={`${display} text-[17px] leading-none md:text-[26px]`}>{t.n}</span>
                  <span className="mt-1 hidden text-[14px] leading-none opacity-75 md:block">{state === 'taken' ? 'Taken' : `${t.seats} seats`}</span>
                </span>
                <span className="flex justify-around">{chairs}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[18px] md:text-[20px]" aria-live="polite">
            {table ? (
              <>
                <span className="font-semibold">
                  Table {table.n}, {table.where}.
                </span>{' '}
                <span className="text-white/70">
                  {guests}, {when}.
                </span>
              </>
            ) : left > 0 ? (
              <span className="text-white/70">
                {left === 1 ? 'One table is' : `${left} tables are`} free for {guests} on {when}. Tap a white one.
              </span>
            ) : (
              <span className="text-white/70">
                Nothing left for {guests} on {when}. Try another time.
              </span>
            )}
          </p>
          <button
            type="button"
            disabled={!table}
            onClick={() => table && onBook(`On a real website, this sends the booking for table ${table.n} to the restaurant.`)}
            className="h-14 shrink-0 rounded-full bg-[#C62F17] px-8 text-[18px] font-semibold text-white transition-colors hover:bg-[#DE3D22] disabled:bg-white/10 disabled:text-white/50"
          >
            {table ? `Book table ${table.n}` : 'Pick a table'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Menu() {
  const [tab, setTab] = useState(0)
  const [shown, setShown] = useState('skewers')
  const dishes = menu[tab].dishes
  const photo = dishes.find((d) => d.img === shown) ?? dishes[0]

  return (
    <div className="grid gap-8 md:gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Menu sections">
          {menu.map((m, i) => (
            <button
              key={m.name}
              type="button"
              aria-pressed={tab === i}
              onClick={() => {
                setTab(i)
                setShown(menu[i].dishes[0].img!)
              }}
              className={`${pill} shrink-0 ${tab === i ? 'bg-[#161413] text-white' : 'bg-[#F2F0ED] hover:bg-[#E4E1DC]'}`}
            >
              {m.name}
            </button>
          ))}
        </div>
        <ul className="mt-6 md:mt-10">
          {dishes.map((d) => (
            <li key={d.name} onPointerEnter={() => d.img && setShown(d.img)} className="flex items-baseline justify-between gap-6 border-t border-black/15 py-5 last:border-b md:py-6">
              <div>
                <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.01em] md:text-[30px]">{d.name}</h3>
                {d.note && <p className="mt-1 text-[17px] text-black/60">{d.note}</p>}
              </div>
              <p className="shrink-0 text-[20px] font-medium tabular-nums md:text-[24px]">RM {d.price}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-4 rounded-[20px] bg-[#F2F0ED] p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <p className="max-w-[24em] text-[18px]">
            <span className="font-semibold">Can’t decide?</span> We’ll cook for the whole table. RM 98 each, for two or more.
          </p>
          <a href="#book" className="inline-flex h-12 shrink-0 items-center self-start rounded-full bg-[#161413] px-6 text-[17px] font-medium text-white transition-colors hover:bg-black/75 sm:self-auto">
            Book a table
          </a>
        </div>
      </div>
      <figure className="order-first lg:order-none">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#F2F0ED] md:rounded-[28px] lg:aspect-[4/5]">
          {dishes
            .filter((d) => d.img)
            .map((d) => (
              <img
                key={d.img}
                src={`${IMG}/${d.img}.jpg`}
                alt={d.name}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${d === photo ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
        </div>
        <figcaption className="mt-3 text-[16px] text-black/60">{photo.name}</figcaption>
      </figure>
    </div>
  )
}

// A "1" with a photo inside. Two of them make the 11 at the top of the page.
const ONE = 'polygon(36% 0, 100% 0, 100% 100%, 36% 100%, 36% 27%, 0 33%, 0 15%)'
function One({ img, alt, pos, delay }: { img: string; alt: string; pos: string; delay: number }) {
  return (
    <div className="h-full flex-1 overflow-hidden" style={{ clipPath: ONE }}>
      <motion.img
        src={`${IMG}/${img}.jpg`}
        alt={alt}
        className="h-full w-full object-cover"
        style={{ objectPosition: pos }}
        initial={{ y: '101%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.3, delay, ease: EASE_OUT }}
      />
    </div>
  )
}

export default function Sebelas() {
  const { demo, toast } = useDemoAction('bg-white text-[#161413]')
  const say = (text: string) => demo(text)()

  return (
    <ConceptShell path="/concepts/sebelas" fontsHref={FONTS} themeColor={C.red}>
      <div className="min-h-screen bg-white font-['Special_Gothic'] text-[18px] leading-[1.45] antialiased" style={{ color: C.coal }}>
        <section className="relative overflow-hidden text-white" style={{ background: C.red }}>
          <header className={`${wrap} relative z-10 flex items-center justify-between py-5 md:py-7`}>
            <a href="#top" className={`${display} text-[22px] md:text-[26px]`}>
              Sebelas
            </a>
            <nav aria-label="Main" className="hidden gap-9 text-[17px] font-medium md:flex">
              <a href="#menu" className="hover:underline hover:underline-offset-4">Menu</a>
              <a href="#groups" className="hover:underline hover:underline-offset-4">Groups</a>
              <a href="#find-us" className="hover:underline hover:underline-offset-4">Find us</a>
            </nav>
            <a href="#book" className="inline-flex h-11 items-center rounded-full bg-white px-5 text-[16px] font-semibold text-[#161413] transition-colors hover:bg-white/85">
              Book a table
            </a>
          </header>
          <div id="top" className={`${wrap} grid gap-10 pt-6 md:pt-0 lg:min-h-[min(860px,calc(100svh-100px))] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-12`}>
            <div className="flex flex-col justify-center lg:pb-24">
              <h1 className={`${display} text-balance text-[clamp(40px,11.4vw,64px)] leading-[0.98] lg:text-[clamp(56px,5.9vw,88px)]`}>Eleven tables around a charcoal grill</h1>
              <p className="mt-6 max-w-[27em] text-[19px] text-white/90 md:mt-8 md:text-[22px]">Sebelas is Malay for eleven. We cook almost everything over charcoal, and you can choose the table you want.</p>
              <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
                <a href="#book" className="inline-flex h-14 items-center rounded-full bg-[#161413] px-8 text-[18px] font-semibold transition-colors hover:bg-black/75">
                  Choose your table
                </a>
                <a href="#menu" className="inline-flex h-14 items-center rounded-full bg-white/15 px-8 text-[18px] font-semibold transition-colors hover:bg-white/25">
                  See the menu
                </a>
              </div>
              <p className="mt-8 text-[17px] text-white/90 md:mt-10">Dinner from 5.30pm, Tuesday to Sunday. Kampung Attap, Kuala Lumpur.</p>
            </div>
            <div className="flex h-[112vw] max-h-[620px] gap-[2%] lg:-mr-2 lg:h-full lg:max-h-none">
              <One img="fire" alt="Flames jumping from a pan in the kitchen" pos="17% 50%" delay={0.1} />
              <One img="skewers" alt="Chicken skewers with charred peppers and sauces" pos="60% 50%" delay={0.24} />
            </div>
          </div>
        </section>

        <section id="menu" className={`!scroll-mt-[-5rem] ${wrap} py-20 md:py-32`}>
          <h2 className={`${display} mb-8 text-[clamp(36px,5vw,68px)] leading-none md:mb-12`}>The menu</h2>
          <Menu />
        </section>

        <section id="book" className="!scroll-mt-[-5rem] text-white" style={{ background: C.coal }}>
          <div className={`${wrap} py-20 md:py-32`}>
            <h2 className={`${display} text-[clamp(36px,5vw,68px)] leading-none`}>Choose your table</h2>
            <p className="mb-10 mt-5 max-w-[32em] text-[19px] text-white/70 md:mb-14 md:text-[21px]">This is our room, with the grill in the middle. Tell us how many you are, and the white tables are the ones you can have.</p>
            <Booking onBook={say} />
          </div>
        </section>

        <section id="groups" className={`!scroll-mt-[-5rem] ${wrap} grid items-center gap-10 py-20 md:gap-14 md:py-32 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]`}>
          <img loading="lazy" src={`${IMG}/room.jpg`} alt="The dining room, with round tables and yellow chairs" className="aspect-[4/3] w-full rounded-[20px] object-cover md:rounded-[28px] lg:aspect-[3/2]" />
          <div>
            <h2 className={`${display} text-[clamp(32px,3.7vw,52px)] leading-[1.02]`}>More than eight of you?</h2>
            <p className="mt-6 max-w-[30em] text-black/75 md:text-[20px]">Table 11 seats eight. If you’re a bigger group, you can have the whole room on a Monday, when we’re normally closed. It fits 42 people, and the set menu is RM 98 each.</p>
            <button type="button" onClick={() => say('On a real website, this opens a short form for group bookings.')} className="mt-8 inline-flex h-14 items-center rounded-full px-8 text-[18px] font-semibold text-white transition-opacity hover:opacity-85" style={{ background: C.red }}>
              Ask about a Monday
            </button>
          </div>
        </section>

        <section id="find-us" className="!scroll-mt-[-5rem]" style={{ background: C.ash }}>
          <div className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]`}>
            <h2 className={`${display} text-[clamp(32px,3.7vw,52px)] leading-[1.02]`}>Find us</h2>
            <dl className="max-w-[380px] text-[17px] md:text-[19px]">
              {[
                ['Tuesday to Thursday', '5.30pm to 10.30pm'],
                ['Friday and Saturday', '5.30pm to 11.30pm'],
                ['Sunday', '5.30pm to 10pm'],
                ['Monday', 'Closed'],
              ].map(([a, b]) => (
                <div key={a} className="flex justify-between gap-4 border-t border-black/15 py-3 last:border-b">
                  <dt>{a}</dt>
                  <dd className="text-right font-medium">{b}</dd>
                </div>
              ))}
            </dl>
            <div className="space-y-4 text-[19px]">
              <p>
                Kampung Attap,
                <br />
                Kuala Lumpur
              </p>
              <p className="max-w-[24em] text-black/70">There’s street parking after 6pm. From the LRT it’s about ten minutes on foot.</p>
              <button type="button" onClick={() => say('On a real website, this opens the restaurant in Google Maps.')} className="font-semibold underline underline-offset-4 hover:no-underline">
                Open in Google Maps
              </button>
            </div>
          </div>
        </section>

        <footer className="overflow-hidden text-white" style={{ background: C.red }}>
          <div className={`${wrap} flex flex-col gap-4 pt-10 text-[17px] md:flex-row md:justify-between md:pt-14`}>
            <p>No pork, and tell us about any allergies when you book.</p>
            <div className="flex gap-7 font-medium">
              <button type="button" onClick={() => say('On a real website, this opens the restaurant’s Instagram.')} className="hover:underline hover:underline-offset-4">Instagram</button>
              <button type="button" onClick={() => say('On a real website, this starts a chat with the restaurant.')} className="hover:underline hover:underline-offset-4">Message us</button>
            </div>
          </div>
          <p aria-hidden="true" className={`${display} -mb-[0.16em] mt-10 select-none whitespace-nowrap text-center text-[17.6vw] leading-[0.95] md:mt-14`}>
            Sebelas
          </p>
        </footer>
      </div>
      {toast}
    </ConceptShell>
  )
}
