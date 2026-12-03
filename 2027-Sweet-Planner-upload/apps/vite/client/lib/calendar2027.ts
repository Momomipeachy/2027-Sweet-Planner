import { assetPath } from "./assetPath"

export type MonthTheme = { soft: string; mid: string; strong: string; ink: string }

// Palettes are taken straight from the design-system primitives (pink, lavender, mint,
// butter, coral, leaf) and blended so every month gets its own sweet pastel.
const pink: MonthTheme = {
  soft: "hsl(341.7 100% 95.5%)",
  mid: "hsl(342.1 89.3% 85.3%)",
  strong: "hsl(338.7 56.6% 51.2%)",
  ink: "hsl(335.9 60.5% 29.8%)",
}
const lavender: MonthTheme = {
  soft: "hsl(258 100% 96.1%)",
  mid: "hsl(256.6 78.4% 85.5%)",
  strong: "hsl(256 49.6% 54.1%)",
  ink: "hsl(255.4 48.1% 31.8%)",
}
const mint: MonthTheme = {
  soft: "hsl(157.1 60% 93.1%)",
  mid: "hsl(157.4 55% 78.2%)",
  strong: "hsl(158.3 51.6% 35.7%)",
  ink: "hsl(158.9 54% 19.6%)",
}
const butter: MonthTheme = {
  soft: "hsl(42.2 100% 92.7%)",
  mid: "hsl(41.3 93.2% 77.1%)",
  strong: "hsl(37.8 83.7% 36.1%)",
  ink: "hsl(37.7 84.3% 20%)",
}
const coral: MonthTheme = {
  soft: "hsl(4.1 100% 94.3%)",
  mid: "hsl(4.5 87% 82%)",
  strong: "hsl(4 57.9% 45.7%)",
  ink: "hsl(3.5 64.2% 26.3%)",
}
const leaf: MonthTheme = {
  soft: "hsl(129 52.6% 92.5%)",
  mid: "hsl(129.5 47.1% 76.3%)",
  strong: "hsl(130.5 46% 34.1%)",
  ink: "hsl(131.7 46.9% 19.2%)",
}

function mix(a: MonthTheme, b: MonthTheme, pct = 50): MonthTheme {
  const m = (x: string, y: string) => `color-mix(in oklab, ${x} ${pct}%, ${y})`
  return { soft: m(a.soft, b.soft), mid: m(a.mid, b.mid), strong: m(a.strong, b.strong), ink: m(a.ink, b.ink) }
}

export type MonthInfo = {
  index: number
  name: string
  short: string
  paletteName: string
  theme: MonthTheme
  scene: string
  sceneLabel: string
  timeOfDay: "Day" | "Night" | "Dusk"
  character: string
  portrait?: string
  muse: string
  look: string
  tagline: string
}

export const MONTHS: MonthInfo[] = [
  {
    index: 0, name: "January", short: "Jan", paletteName: "Icy Periwinkle", theme: mix(lavender, mint, 60),
    scene: assetPath("mercury-stock/adobe-stock-547344504-a3c6ef8e7e59.jpg"), sceneLabel: "Frosty café steps", timeOfDay: "Day", portrait: assetPath("mercury-attachments/january-cafe.png"),
    character: assetPath("mercury-stock/adobe-stock-506662854-03951ec74619.jpg"),
    muse: "Ivy", look: "LOVE hoodie, denim shorts & heart sneakers", tagline: "Fresh pages, fresh snow, a brand-new year.",
  },
  {
    index: 1, name: "February", short: "Feb", paletteName: "Lantern Blush", theme: pink,
    scene: assetPath("mercury-stock/adobe-stock-224385595-bba0855f5440.jpg"), sceneLabel: "Valentine café", timeOfDay: "Day", portrait: assetPath("mercury-attachments/february-valentine-cafe.png"),
    character: assetPath("mercury-stock/adobe-stock-591810863-9172d6209617.jpg"),
    muse: "Mei", look: "Heart cardigan, cargo pants & a pink crossbody", tagline: "Huat ah! Oranges, lanterns and lo hei.",
  },
  {
    index: 2, name: "March", short: "Mar", paletteName: "Mint Bloom", theme: mint,
    scene: assetPath("mercury-stock/adobe-stock-541114228-52435fa207e6.jpg"), sceneLabel: "Blossom café street", timeOfDay: "Day", portrait: assetPath("mercury-attachments/march-blossom-cafe.png"),
    character: assetPath("mercury-stock/adobe-stock-692288945-e321b8fcb3b6.jpg"),
    muse: "Sofia", look: "Floral puff-sleeve top, pink wide-legs & bunny backpack", tagline: "Little blooms of habit, watered daily.",
  },
  {
    index: 3, name: "April", short: "Apr", paletteName: "Lemon Drizzle", theme: butter,
    scene: assetPath("mercury-stock/adobe-stock-364286080-2b3a877db87a.jpg"), sceneLabel: "Lavender beach day", timeOfDay: "Day", portrait: assetPath("mercury-attachments/april-beach-day.png"),
    character: assetPath("mercury-stock/adobe-stock-638059097-09f47e1dacee.jpg"),
    muse: "Amara", look: "Floral shirt, straw hat & a woven beach tote", tagline: "Inter-monsoon showers, big creative ideas.",
  },
  {
    index: 4, name: "May", short: "May", paletteName: "Pea Shoot", theme: leaf,
    scene: assetPath("mercury-stock/adobe-stock-541696702-e89b71f919a6.jpg"), sceneLabel: "Marina Bay Sands", timeOfDay: "Day", portrait: assetPath("mercury-attachments/may-mbs.jpg"),
    character: assetPath("mercury-stock/adobe-stock-387945668-2cb954351d7e.jpg"),
    muse: "Hana", look: "Straw hat, pink pinafore & frilly socks", tagline: "Long weekends and longer picnics.",
  },
  {
    index: 5, name: "June", short: "Jun", paletteName: "Peach Shore", theme: coral,
    scene: assetPath("mercury-stock/adobe-stock-435479982-8d0d4663b58a.jpg"), sceneLabel: "Supertree Grove", timeOfDay: "Day", portrait: assetPath("mercury-attachments/june-supertree.png"),
    character: assetPath("mercury-stock/adobe-stock-591809733-e3864cda93a0.jpg"),
    muse: "Yuki", look: "Yellow gingham top & ruffled lace skirt", tagline: "School's out — pack the sunscreen.",
  },
  {
    index: 6, name: "July", short: "Jul", paletteName: "Mango Sorbet", theme: mix(butter, pink, 55),
    scene: assetPath("mercury-stock/adobe-stock-347584703-f3e5d79ca6e7.jpg"), sceneLabel: "Riverside quay", timeOfDay: "Day", portrait: assetPath("mercury-attachments/july-riverside.png"),
    character: assetPath("mercury-stock/adobe-stock-559135062-ead54d036683.jpg"),
    muse: "Zuri", look: "Lilac floral ruffle dress & wedge sandals", tagline: "Golden hour, every hour.",
  },
  {
    index: 7, name: "August", short: "Aug", paletteName: "Strawberry Sparkle", theme: mix(pink, coral, 60),
    scene: assetPath("mercury-stock/adobe-stock-306589031-1a825d743d32.jpg"), sceneLabel: "Merlion Park", timeOfDay: "Day", portrait: assetPath("mercury-attachments/august-national-day.png"),
    character: assetPath("mercury-stock/adobe-stock-692288824-9332fed99f40.jpg"),
    muse: "Priya", look: "Red-and-white Singapore tee & pleated skirt", tagline: "Majulah! Red, white and fireworks.",
  },
  {
    index: 8, name: "September", short: "Sep", paletteName: "Moon Lilac", theme: lavender,
    scene: assetPath("mercury-stock/adobe-stock-613728151-21a8bec148ed.jpg"), sceneLabel: "Rooftop birthday", timeOfDay: "Night", portrait: assetPath("mercury-attachments/september-rooftop-birthday.png"),
    character: assetPath("mercury-stock/adobe-stock-861748174-d31d70bed53d.jpg"),
    muse: "Lin", look: "Sparkly sequin dress & a birthday tiara", tagline: "Lanterns, mooncakes and wishes.",
  },
  {
    index: 9, name: "October", short: "Oct", paletteName: "Pumpkin Cream", theme: mix(butter, coral),
    scene: assetPath("mercury-stock/adobe-stock-527052164-128463539e58.jpg"), sceneLabel: "Rainy city glow", timeOfDay: "Night", portrait: assetPath("mercury-attachments/october-rainy-city.png"),
    character: assetPath("mercury-stock/adobe-stock-442619071-e23664c11663.jpg"),
    muse: "Nadia", look: "Pink raincoat, chunky scarf & a clear umbrella", tagline: "Deepavali lights and crunchy-leaf moods.",
  },
  {
    index: 10, name: "November", short: "Nov", paletteName: "Wisteria Dusk", theme: mix(lavender, pink),
    scene: assetPath("mercury-stock/adobe-stock-547622435-970968e96cae.jpg"), sceneLabel: "East Coast Park", timeOfDay: "Day", portrait: assetPath("mercury-attachments/november-east-coast.png"),
    character: assetPath("mercury-stock/adobe-stock-451822060-a64cc674eb61.jpg"),
    muse: "Clara", look: "Chunky knit cardigan, plaid scarf & beanie", tagline: "Skyline nights, slow mornings, holidays begin.",
  },
  {
    index: 11, name: "December", short: "Dec", paletteName: "Holly Mint", theme: mix(mint, leaf),
    scene: assetPath("mercury-stock/adobe-stock-530505500-174153a62630.jpg"), sceneLabel: "Orchard Road lights", timeOfDay: "Night", portrait: assetPath("mercury-attachments/december-orchard-road.png"),
    character: assetPath("mercury-stock/adobe-stock-657828130-3298f7734c51.jpg"),
    muse: "Ayo", look: "Snowflake sweater, fluffy boots & a festive latte", tagline: "Fairy lights, gift lists, a year well lived.",
  },
]

export const YEAR = 2027

export const pad = (n: number) => String(n).padStart(2, "0")
export const dateKey = (month: number, day: number) => `${YEAR}-${pad(month + 1)}-${pad(day)}`
export const daysInMonth = (month: number) => new Date(YEAR, month + 1, 0).getDate()
export const firstWeekday = (month: number) => new Date(YEAR, month, 1).getDay()

// Singapore gazetted public holidays 2027 (lunar & Islamic dates follow MOM's announcement).
export const PUBLIC_HOLIDAYS: Record<string, string> = {
  "2027-01-01": "New Year's Day",
  "2027-02-06": "Chinese New Year",
  "2027-02-07": "Chinese New Year (Day 2)",
  "2027-02-08": "CNY holiday in lieu",
  "2027-03-10": "Hari Raya Puasa",
  "2027-03-26": "Good Friday",
  "2027-05-01": "Labour Day",
  "2027-05-17": "Hari Raya Haji",
  "2027-05-20": "Vesak Day",
  "2027-08-09": "National Day",
  "2027-10-29": "Deepavali",
  "2027-12-25": "Christmas Day",
}

export const FESTIVE: Record<string, string> = {
  "2027-01-22": "Thaipusam",
  "2027-02-05": "CNY Eve reunion dinner",
  "2027-02-09": "Ramadan begins",
  "2027-02-14": "Valentine's Day",
  "2027-02-20": "Chap Goh Mei",
  "2027-03-28": "Easter Sunday",
  "2027-04-05": "Qing Ming",
  "2027-05-09": "Mother's Day",
  "2027-06-09": "Dragon Boat Festival",
  "2027-06-20": "Father's Day",
  "2027-07-04": "Youth Day",
  "2027-07-21": "Racial Harmony Day",
  "2027-08-16": "Hungry Ghost Festival",
  "2027-09-01": "Teachers' Day",
  "2027-09-15": "Mid-Autumn Festival",
  "2027-10-31": "Halloween",
  "2027-12-22": "Dongzhi (Winter Solstice)",
  "2027-12-24": "Christmas Eve",
  "2027-12-31": "New Year's Eve",
}

// MOE school calendar 2027 (primary & secondary).
export const SCHOOL_BREAKS = [
  { start: "2027-01-01", end: "2027-01-03", label: "Year-end school holidays" },
  { start: "2027-03-13", end: "2027-03-21", label: "March school holidays" },
  { start: "2027-05-29", end: "2027-06-27", label: "June school holidays" },
  { start: "2027-09-04", end: "2027-09-12", label: "September school holidays" },
  { start: "2027-11-20", end: "2027-12-31", label: "Year-end school holidays" },
]

export const SCHOOL_DAYS_OFF: Record<string, string> = {
  "2027-07-05": "Youth Day school holiday",
  "2027-09-03": "Teachers' Day school holiday",
  "2027-10-01": "Children's Day (primary)",
}

export type DayTag = { kind: "ph" | "school" | "festive"; label: string }

export function tagsFor(key: string): DayTag[] {
  const tags: DayTag[] = []
  if (PUBLIC_HOLIDAYS[key]) tags.push({ kind: "ph", label: PUBLIC_HOLIDAYS[key] })
  if (FESTIVE[key]) tags.push({ kind: "festive", label: FESTIVE[key] })
  if (SCHOOL_DAYS_OFF[key]) tags.push({ kind: "school", label: SCHOOL_DAYS_OFF[key] })
  const brk = SCHOOL_BREAKS.find((b) => key >= b.start && key <= b.end)
  if (brk) tags.push({ kind: "school", label: brk.label })
  return tags
}

export function monthHighlights(month: number) {
  const out: { key: string; day: number; weekday: string; tags: DayTag[] }[] = []
  const total = daysInMonth(month)
  const seenBreaks = new Set<string>()
  for (let d = 1; d <= total; d++) {
    const key = dateKey(month, d)
    const tags = tagsFor(key).filter((t) => {
      if (t.kind !== "school" || SCHOOL_DAYS_OFF[key] === t.label) return true
      if (seenBreaks.has(t.label)) return false
      seenBreaks.add(t.label)
      return true
    })
    if (tags.length) {
      out.push({ key, day: d, weekday: new Date(YEAR, month, d).toLocaleDateString("en-SG", { weekday: "short" }), tags })
    }
  }
  return out
}

export function formatLong(key: string) {
  const [y, m, d] = key.split("-").map(Number)
  return new Date(y, m - 1, d).toLocaleDateString("en-SG", { weekday: "long", day: "numeric", month: "long" })
}
