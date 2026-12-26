// Every word on the Weng Choon page, in the three languages.
export type Lang = 'en' | 'ms' | 'zh'

// '' = no tyres, 'any' = any brand, 'other' = a brand not listed here.
export type Brand = '' | 'any' | 'Toyo' | 'Dunlop' | 'other'

export const langs: { id: Lang; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'ms', label: 'BM', name: 'Bahasa Melayu' },
  { id: 'zh', label: '中文', name: '中文' },
]

const en = {
  draft: ['Draft by', 'Not launched yet.'],
  nav: { rims: 'Rims', tyres: 'Tyres', reviews: 'Reviews', branches: 'Branches', contact: 'Contact us', open: 'Open menu', close: 'Close menu', language: 'Language' },
  hero: {
    title: 'Sport rims and tyres in Cheras, Kajang and Gombak',
    text: 'Choose a rim from photos of our own racks, or find your tyre size, then ask us the price on WhatsApp.',
    rims: 'See the rims',
    tyres: 'Find my tyre size',
  },
  chat: 'Chat with us on WhatsApp',
  hello: 'Hi Weng Choon, I have a question about rims and tyres.',
  rims: {
    title: 'Tap a rim you like',
    text: (n: number) => `These are the real racks in our shop. You can tap ${n} rims here, and there are more in the shop.`,
    racks: { a: 'Sport rims', b: 'BMW rims', c: 'Mercedes-Benz rims' },
    count: (n: number) => `${n} rims`,
    rim: (n: number) => `Rim ${n}`,
    car: 'Your car',
    carHint: 'Example: Myvi',
    brand: 'Tyre brand',
    ask: 'Ask the price',
    message: (n: number, rack: string, car: string, brand: Brand) =>
      `Hi Weng Choon, I want to ask about rim ${n} from the ${rack} rack.${car && ` My car is a ${car}.`}${{ '': '', any: ' I need tyres too, any brand.', Toyo: ' I need Toyo tyres too.', Dunlop: ' I need Dunlop tyres too.', other: ' I need tyres too. Which brands do you have?' }[brand]} What sizes do you have, and how much is it?`,
  },
  brands: { '': 'Rims only', any: 'Any brand', Toyo: 'Toyo', Dunlop: 'Dunlop', other: 'Another brand' },
  tyres: {
    title: 'Find your tyre size',
    text: 'The size is written on the side of your tyre. Choose the same numbers here and the drawing changes to match.',
    width: 'Width',
    profile: 'Profile',
    rim: 'Rim',
    sidewall: 'Sidewall',
    inch: 'inch',
    explain: (p: number, mm: number) => `Profile ${p} means the sidewall is ${p}% of the width, so ${mm} mm.`,
    height: (mm: number) => `The whole tyre is ${mm} mm high.`,
    brand: 'Tyre brand',
    qty: 'How many?',
    ask: (size: string) => `Ask the price for ${size}`,
    message: (size: string, qty: number, brand: Brand) =>
      `Hi Weng Choon, how much for ${qty} ${brand === 'Toyo' || brand === 'Dunlop' ? `${brand} ` : ''}${qty === 1 ? 'tyre' : 'tyres'}, size ${size}?${brand === 'any' ? ' Any brand is fine.' : brand === 'other' ? ' Which brands do you have?' : ''}`,
    drawing: (size: string) => `Drawing of a ${size} tyre from the side and from the front`,
  },
  reviews: {
    title: 'What customers say',
    facebook: 'of people on Facebook recommend us, from 4,614 reviews',
    google: 'on Google for our Cheras shop, from 214 reviews',
    from: (shop: string) => `Google review, ${shop}`,
    stars: '5 out of 5 stars',
    more: 'Read more on Google',
  },
  branches: {
    title: 'Our branches',
    hq: 'HQ',
    maps: 'Open Google Maps',
    ask: 'WhatsApp',
    message: (shop: string) => `Hi Weng Choon, I have a question for the ${shop} branch.`,
    photo: (shop: string) => `The Weng Choon shop in ${shop}`,
  },
  hours: { title: 'Opening hours', week: 'Mon to Sat', sunday: 'Sunday', ask: 'Message us for the opening hours' },
  contact: { title: 'Contact us', text: 'Not sure which branch to go to? Ask us first.', phone: 'Phone and WhatsApp', office: 'Cheras office', email: 'Email', follow: 'Follow us', chat: 'Chat on WhatsApp' },
}

type Text = typeof en

const ms: Text = {
  draft: ['Draf oleh', 'Belum dilancarkan.'],
  nav: { rims: 'Rim', tyres: 'Tayar', reviews: 'Ulasan', branches: 'Cawangan', contact: 'Hubungi kami', open: 'Buka menu', close: 'Tutup menu', language: 'Bahasa' },
  hero: {
    title: 'Sport rim dan tayar di Cheras, Kajang dan Gombak',
    text: 'Pilih rim daripada gambar rak kami sendiri, atau cari saiz tayar anda, kemudian tanya harganya di WhatsApp.',
    rims: 'Lihat rim',
    tyres: 'Cari saiz tayar',
  },
  chat: 'Hubungi kami di WhatsApp',
  hello: 'Hai Weng Choon, saya nak tanya tentang rim dan tayar.',
  rims: {
    title: 'Tekan rim yang anda suka',
    text: (n) => `Ini rak sebenar di kedai kami. Ada ${n} rim yang boleh ditekan di sini, dan banyak lagi di kedai.`,
    racks: { a: 'Sport rim', b: 'Rim BMW', c: 'Rim Mercedes-Benz' },
    count: (n) => `${n} rim`,
    rim: (n) => `Rim ${n}`,
    car: 'Kereta anda',
    carHint: 'Contoh: Myvi',
    brand: 'Jenama tayar',
    ask: 'Tanya harga',
    message: (n, rack, car, brand) =>
      `Hai Weng Choon, saya nak tanya rim ${n} di rak ${rack}.${car && ` Kereta saya ${car}.`}${{ '': '', any: ' Saya nak tayar sekali, apa-apa jenama.', Toyo: ' Saya nak tayar Toyo sekali.', Dunlop: ' Saya nak tayar Dunlop sekali.', other: ' Saya nak tayar sekali. Ada jenama apa?' }[brand]} Ada saiz apa, dan berapa harganya?`,
  },
  brands: { '': 'Rim sahaja', any: 'Apa-apa jenama', Toyo: 'Toyo', Dunlop: 'Dunlop', other: 'Jenama lain' },
  tyres: {
    title: 'Cari saiz tayar anda',
    text: 'Saiz tertulis di tepi tayar anda. Pilih nombor yang sama di sini dan lukisan akan berubah mengikut saiz itu.',
    width: 'Lebar',
    profile: 'Profil',
    rim: 'Rim',
    sidewall: 'Dinding tayar',
    inch: 'inci',
    explain: (p, mm) => `Profil ${p} bermaksud dinding tayar ialah ${p}% daripada lebarnya, iaitu ${mm} mm.`,
    height: (mm) => `Tinggi keseluruhan tayar ialah ${mm} mm.`,
    brand: 'Jenama tayar',
    qty: 'Berapa biji?',
    ask: (size) => `Tanya harga ${size}`,
    message: (size, qty, brand) =>
      `Hai Weng Choon, berapa harga tayar ${brand === 'Toyo' || brand === 'Dunlop' ? `${brand} ` : ''}${size}, ${qty} biji?${brand === 'any' ? ' Apa-apa jenama pun boleh.' : brand === 'other' ? ' Ada jenama apa?' : ''}`,
    drawing: (size) => `Lukisan tayar ${size} dari sisi dan dari depan`,
  },
  reviews: {
    title: 'Kata pelanggan kami',
    facebook: 'orang di Facebook mengesyorkan kami, daripada 4,614 ulasan',
    google: 'di Google untuk kedai Cheras, daripada 214 ulasan',
    from: (shop) => `Ulasan Google, ${shop}`,
    stars: '5 daripada 5 bintang',
    more: 'Baca lagi di Google',
  },
  branches: {
    title: 'Cawangan kami',
    hq: 'Ibu pejabat',
    maps: 'Buka Google Maps',
    ask: 'WhatsApp',
    message: (shop) => `Hai Weng Choon, saya nak tanya cawangan ${shop}.`,
    photo: (shop) => `Kedai Weng Choon di ${shop}`,
  },
  hours: { title: 'Waktu buka', week: 'Isnin – Sabtu', sunday: 'Ahad', ask: 'Mesej kami untuk waktu buka' },
  contact: { title: 'Hubungi kami', text: 'Tak pasti cawangan mana? Tanya kami dulu.', phone: 'Telefon dan WhatsApp', office: 'Pejabat Cheras', email: 'E-mel', follow: 'Ikuti kami', chat: 'Mesej di WhatsApp' },
}

const zh: Text = {
  draft: ['草稿由', '制作，尚未正式上线。'],
  nav: { rims: '轮圈', tyres: '轮胎', reviews: '顾客评价', branches: '分行', contact: '联系我们', open: '打开菜单', close: '关闭菜单', language: '语言' },
  hero: {
    title: '运动轮圈与轮胎，蕉赖、加影、鹅唛都有店',
    text: '从我们店里的货架照片选轮圈，或查找您的轮胎尺寸，再用 WhatsApp 问价钱。',
    rims: '看轮圈',
    tyres: '找轮胎尺寸',
  },
  chat: '用 WhatsApp 联系我们',
  hello: 'Weng Choon 你好，我想问轮圈和轮胎。',
  rims: {
    title: '点选您喜欢的轮圈',
    text: (n) => `这是我们店里的真实货架。这里有 ${n} 个轮圈可以点选，店里还有更多。`,
    racks: { a: '运动轮圈', b: 'BMW 轮圈', c: 'Mercedes-Benz 轮圈' },
    count: (n) => `${n} 个轮圈`,
    rim: (n) => `轮圈 ${n}`,
    car: '您的车',
    carHint: '例如：Myvi',
    brand: '轮胎品牌',
    ask: '询问价钱',
    message: (n, rack, car, brand) =>
      `Weng Choon 你好，我想问「${rack}」货架的 ${n} 号轮圈。${car && `我的车是 ${car}。`}${{ '': '', any: '我也要轮胎，任何品牌都可以。', Toyo: '我也要 Toyo 轮胎。', Dunlop: '我也要 Dunlop 轮胎。', other: '我也要轮胎，请问有什么品牌？' }[brand]}请问有什么尺寸，价钱多少？`,
  },
  brands: { '': '只要轮圈', any: '任何品牌', Toyo: 'Toyo', Dunlop: 'Dunlop', other: '其他品牌' },
  tyres: {
    title: '查找您的轮胎尺寸',
    text: '尺寸写在轮胎侧面。在这里选同样的数字，图会跟着改变。',
    width: '胎宽',
    profile: '扁平比',
    rim: '轮圈',
    sidewall: '胎壁',
    inch: '寸',
    explain: (p, mm) => `扁平比 ${p} 表示胎壁高度是胎宽的 ${p}%，也就是 ${mm} mm。`,
    height: (mm) => `整条轮胎高 ${mm} mm。`,
    brand: '轮胎品牌',
    qty: '要几条？',
    ask: (size) => `询问 ${size} 的价钱`,
    message: (size, qty, brand) =>
      `Weng Choon 你好，请问 ${qty} 条${brand === 'Toyo' || brand === 'Dunlop' ? ` ${brand} ` : ''}轮胎，尺寸 ${size}，价钱多少？${brand === 'any' ? '任何品牌都可以。' : brand === 'other' ? '有什么品牌？' : ''}`,
    drawing: (size) => `${size} 轮胎的侧面图和正面图`,
  },
  reviews: {
    title: '顾客怎么说',
    facebook: '的 Facebook 用户推荐我们，共 4,614 则评价',
    google: '蕉赖店的 Google 评分，共 214 则评价',
    from: (shop) => `Google 评价，${shop}`,
    stars: '5 颗星（满分 5 颗）',
    more: '到 Google 看更多评价',
  },
  branches: {
    title: '我们的分行',
    hq: '总行',
    maps: '打开 Google Maps',
    ask: 'WhatsApp',
    message: (shop) => `Weng Choon 你好，我想问${shop}分行。`,
    photo: (shop) => `Weng Choon ${shop}店`,
  },
  hours: { title: '营业时间', week: '星期一至六', sunday: '星期日', ask: '营业时间请 WhatsApp 询问' },
  contact: { title: '联系我们', text: '不确定去哪一间？先问问我们。', phone: '电话和 WhatsApp', office: '蕉赖办公室', email: '电邮', follow: '关注我们', chat: '用 WhatsApp 联系' },
}

export const text: Record<Lang, Text> = { en, ms, zh }

// Real five-star Google reviews, word for word. The other languages are our
// own translations and are shown under the original.
export const reviews: { name: string; shop: 'kajang' | 'gombak'; from: Lang; said: Record<Lang, string> }[] = [
  {
    name: 'Shamirul Isa',
    shop: 'gombak',
    from: 'ms',
    said: {
      ms: 'Servis terbaik.. tayar branded murah kot… Servis sgt cepat…sangat sangat sangat berpuas hati',
      en: 'The best service. Branded tyres, and cheap too. Very fast. Very, very, very satisfied.',
      zh: '服务最好，品牌轮胎也很便宜，速度很快，非常非常非常满意。',
    },
  },
  {
    name: 'Emily C',
    shop: 'kajang',
    from: 'en',
    said: {
      en: 'Excellent service! Staff were friendly..Highly recommended!',
      ms: 'Servis yang sangat bagus! Staf mesra. Sangat disyorkan!',
      zh: '服务非常好！员工很友善，非常推荐！',
    },
  },
  {
    name: 'Mizz Lyana Nizam',
    shop: 'gombak',
    from: 'ms',
    said: { ms: 'Service tip top..Mesra N peramah…', en: 'Top service. Warm and friendly.', zh: '服务一流，亲切又友善。' },
  },
  {
    name: 'Papso SV',
    shop: 'gombak',
    from: 'en',
    said: { en: 'Good for price.', ms: 'Berbaloi dengan harganya.', zh: '价钱很值得。' },
  },
]

type Hours = { week: string; sunday: string }

// Hours come from public listings, not from the owner yet. Kajang has none.
export const shops: { id: 'cheras' | 'kajang' | 'gombak'; name: Record<Lang, string>; lines: string[]; map: string; hours?: Hours; w: number; h: number }[] = [
  {
    id: 'cheras',
    name: { en: 'Cheras', ms: 'Cheras', zh: '蕉赖' },
    lines: ['15, Jalan Perdana 4', 'Taman Segar Perdana, Batu 9', '43200 Cheras, Selangor'],
    map: 'Weng Choon Auto Service & Tyre, 15 Jalan Perdana 4, Taman Segar Perdana, 43200 Cheras',
    hours: { week: '9am – 7pm', sunday: '9am – 4pm' },
    w: 1600,
    h: 900,
  },
  {
    id: 'kajang',
    name: { en: 'Kajang', ms: 'Kajang', zh: '加影' },
    lines: ['2-G, Jalan Reko Sentral 6', 'Reko Sentral', '43000 Kajang, Selangor'],
    map: 'Weng Choon Auto Services & Tyre Kajang, Jalan Reko Sentral 6, 43000 Kajang',
    w: 1300,
    h: 867,
  },
  {
    id: 'gombak',
    name: { en: 'Gombak', ms: 'Gombak', zh: '鹅唛' },
    lines: ['2, Jalan SG 1/5', 'Taman Sri Gombak', '68100 Batu Caves, Selangor'],
    map: 'Weng Choon Sport Rim-Gombak, 2 Jalan SG 1/5, Taman Sri Gombak, 68100 Batu Caves',
    hours: { week: '9.30am – 7pm', sunday: '9.30am – 5pm' },
    w: 1300,
    h: 867,
  },
]

// Tyre sizes that are really sold, by rim: "width/profile". Only these can be
// chosen, so the drawing never shows a tyre that doesn't exist.
const sold: Record<number, string> = {
  12: '145/80 155/70',
  13: '155/70 165/65 165/70 165/80 175/60 175/70 185/60',
  14: '155/65 165/55 165/60 165/65 175/65 175/70 185/55 185/60 185/65 185/70 195/60 195/70',
  15: '165/50 165/55 175/50 175/65 185/55 185/60 185/65 195/50 195/55 195/60 195/65 205/55 205/60 205/65 205/70 215/65 215/70 215/75 225/70 225/75 235/75 255/70 265/70',
  16: '185/55 195/45 195/50 195/55 195/60 205/45 205/50 205/55 205/60 205/65 215/55 215/60 215/65 215/70 225/50 225/55 225/60 225/70 225/75 235/60 235/70 245/70 245/75 255/70 265/70 265/75 285/75',
  17: '195/40 205/40 205/45 205/50 205/55 215/40 215/45 215/50 215/55 215/60 225/45 225/50 225/55 225/60 225/65 235/45 235/55 235/65 245/40 245/45 245/65 255/40 265/65 265/70 285/70',
  18: '215/35 215/40 215/45 215/50 215/55 225/40 225/45 225/50 225/55 225/60 235/40 235/45 235/50 235/55 235/60 245/35 245/40 245/45 245/50 255/35 255/40 255/45 255/55 265/35 265/60 265/65 275/35 275/40 285/60',
  19: '225/35 225/40 225/45 225/55 235/35 235/40 235/45 235/50 235/55 245/35 245/40 245/45 245/55 255/30 255/35 255/40 255/50 255/55 265/30 265/35 265/50 265/55 275/30 275/35 275/40 285/35 285/45',
  20: '225/35 235/35 235/55 245/30 245/35 245/40 245/45 245/50 255/30 255/35 255/40 255/45 255/50 265/50 275/30 275/35 275/40 275/45 275/55 285/30 285/35 285/50 295/40 315/35',
  21: '245/35 255/35 255/40 265/40 275/35 275/40 275/45 285/40 295/35 295/40 315/40',
  22: '265/35 265/40 275/40 275/50 285/35 285/40 285/45 315/30 315/35 325/35',
}

export type Size = { width: number; profile: number; rim: number }

export const sizes: Size[] = Object.entries(sold).flatMap(([rim, list]) =>
  list.split(' ').map((s) => {
    const [width, profile] = s.split('/').map(Number)
    return { width, profile, rim: Number(rim) }
  }),
)
