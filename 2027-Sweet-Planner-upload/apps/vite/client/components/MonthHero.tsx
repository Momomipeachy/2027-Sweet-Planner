import { Moon, Sun, Sunset } from "lucide-react"
import type { MonthInfo } from "../lib/calendar2027"
import { pad } from "../lib/calendar2027"

type Props = { month: MonthInfo; onPrev?: () => void; onNext?: () => void }

export function MonthHero({ month }: Props) {
  const TimeIcon = month.timeOfDay === "Night" ? Moon : month.timeOfDay === "Dusk" ? Sunset : Sun
  const image = month.portrait ?? month.scene

  return (
    <section
      aria-label={`${month.name} 2027 cover`}
      className="relative flex h-[720px] flex-col gap-ds-sm overflow-hidden rounded-xl bg-[var(--m-mid)] p-ds-lg shadow-xl lg:sticky lg:top-ds-lg lg:h-[calc(100vh-140px)] lg:min-h-[640px]" data-oid="408f125d94" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <img
        key={`bg-${image}`}
        src={image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl"
        onError={(event) => {
          event.currentTarget.hidden = true
        }} data-oid="b59ea6cbfa"
      />
      <img
        key={image}
        src={image}
        alt={`${month.muse} at ${month.sceneLabel} for ${month.name}`}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[30%] h-[70%] w-full animate-fade-in object-contain object-bottom"
        onError={(event) => {
          event.currentTarget.hidden = true
        }} data-oid="8732d9b983"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-[var(--m-ink)]/75 via-[var(--m-ink)]/40 to-transparent" data-oid="09f936e5c7" />

      <div className="relative z-10 flex items-start justify-between" data-oid="ba52b146e1">
        <div className="flex items-end gap-ds-md" data-oid="706af6a070">
          <p className="type-display text-[96px] leading-[0.85] text-primary-foreground/90" data-oid="0ca7fd58b4">{pad(month.index + 1)}</p>
          <div className="flex flex-col gap-ds-xs pb-ds-xs" data-oid="e4e54fedd2">
            <span className="type-caption inline-flex w-fit items-center gap-ds-xs rounded-full bg-background/85 px-ds-sm py-ds-xs text-foreground uppercase backdrop-blur" data-oid="3c43045f47" data-oid-text-editable="false">
              <TimeIcon className="h-3.5 w-3.5" />
              {month.timeOfDay} · {month.sceneLabel}
            </span>
            <h2 className="type-display text-[48px] text-primary-foreground" data-oid="8fa5414aee">{month.name}</h2>
          </div>
        </div>
      </div>
    </section>
  )
}
