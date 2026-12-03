import { useState, type CSSProperties } from "react"
import { useSearchParams } from "react-router-dom"
import { DayPanel } from "../components/DayPanel"
import { MonthGrid } from "../components/MonthGrid"
import { MonthHero } from "../components/MonthHero"
import { TopBar } from "../components/TopBar"
import { MONTHS, dateKey } from "../lib/calendar2027"
import { usePlanner } from "../lib/planner"

const now = new Date()
const startMonth = now.getFullYear() === 2027 ? now.getMonth() : 0
const startDay = now.getFullYear() === 2027 ? now.getDate() : 1

export default function Index() {
  const [params] = useSearchParams()
  const param = params.get("date")
  const fromParam = param && /^2027-\d{2}-\d{2}$/.test(param) ? param : null
  const [month, setMonth] = useState(fromParam ? Number(fromParam.slice(5, 7)) - 1 : startMonth)
  const [selected, setSelected] = useState(fromParam ?? dateKey(startMonth, startDay))
  const { get, update } = usePlanner()
  const info = MONTHS[month]
  const vars = {
    "--m-soft": info.theme.soft,
    "--m-mid": info.theme.mid,
    "--m-strong": info.theme.strong,
    "--m-ink": info.theme.ink,
  } as CSSProperties

  const goTo = (m: number) => {
    setMonth(m)
    setSelected(dateKey(m, 1))
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background" style={vars} data-oid="45fbb93970" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="*">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,var(--m-mid),transparent_45%),radial-gradient(circle_at_0%_100%,var(--m-soft),transparent_50%)] opacity-70 transition-all duration-700" data-oid="c991396a9c" />
      <div className="relative mx-auto flex max-w-[1840px] flex-col gap-ds-lg p-ds-md md:p-ds-xl" data-oid="879b081085">
        <TopBar month={month} onSelect={goTo} />
        <div className="grid items-start gap-ds-lg lg:grid-cols-[420px_minmax(0,1fr)] 2xl:grid-cols-[460px_minmax(0,1fr)_420px]" data-oid="bbf2bbd413">
          <MonthHero month={info} onPrev={() => goTo((month + 11) % 12)} onNext={() => goTo((month + 1) % 12)} />
          <MonthGrid month={info} selected={selected} onSelect={setSelected} getEntry={get} />
          <DayPanel dateKey={selected} entry={get(selected)} update={update} />
        </div>
        <p className="type-caption text-center text-muted-foreground" data-oid="e75b8b4a52">
          Weeks run Sunday to Saturday. Holidays follow Singapore's MOM gazette and MOE school calendar for 2027; lunar and Islamic dates may shift slightly once confirmed.
        </p>
      </div>
    </main>
  )
}
