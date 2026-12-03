import { ChevronLeft, ChevronRight, Moon, Sun, Sunset } from "lucide-react"
import type { MonthInfo } from "../lib/calendar2027"
import { pad } from "../lib/calendar2027"

type Props = { month: MonthInfo; onPrev: () => void; onNext: () => void }

export function MonthHero({ month, onPrev, onNext }: Props) {
  const TimeIcon = month.timeOfDay === "Night" ? Moon : month.timeOfDay === "Dusk" ? Sunset : Sun
  const image = month.portrait ?? month.scene

  return (
    <section
      aria-label={`${month.name} 2027 cover`}
      className="relative flex flex-col gap-ds-md overflow-hidden rounded-xl bg-[var(--m-mid)] p-ds-lg shadow-xl lg:sticky lg:top-ds-lg lg:h-[calc(100vh-140px)] lg:min-h-[640px]" data-oid="408f125d94" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <img
        key={`bg-${image}`}
        src={image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
        onError={(event) => {
          event.currentTarget.hidden = true
        }} data-oid="b59ea6cbfa"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--m-ink)]/70 via-[var(--m-ink)]/30 to-[var(--m-ink)]/80" data-oid="8732d9b983" />

      <div className="relative z-10 flex items-start justify-between" data-oid="ba52b146e1">
        <div className="flex items-end gap-ds-md" data-oid="706af6a070">
          <p className="type-display text-[96px] leading-[0.85] text-primary-foreground/90" data-oid="0ca7fd58b4">{pad(month.index + 1)}</p>
          <div className="flex flex-col gap-ds-xs pb-ds-xs" data-oid="e4e54fedd2">
            <span className="type-caption inline-flex w-fit items-center gap-ds-xs rounded-full bg-background/85 px-ds-sm py-ds-xs text-foreground uppercase backdrop-blur" data-oid="3c43045f47" data-oid-text-editable="false">
              <TimeIcon className="h-3.5 w-3.5" />
              {month.timeOfDay} · {month.sceneLabel}
            </span>
            <h2 className="type-display text-[48px] text-primary-foreground" data-oid="8fa5414aee">{month.name}</h2>
            <p className="type-label text-primary-foreground/90" data-oid="94b5724725">{month.paletteName}</p>
          </div>
        </div>
        <div className="flex gap-ds-xs" data-oid="7f4e463d9f">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous month"
            className="ds-button ds-button-secondary h-11 w-11 rounded-full p-0 backdrop-blur" data-oid="44de26913b"
          >
            <ChevronLeft className="h-5 w-5" data-oid="33e791417f" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next month"
            className="ds-button ds-button-secondary h-11 w-11 rounded-full p-0 backdrop-blur" data-oid="4a630e1315"
          >
            <ChevronRight className="h-5 w-5" data-oid="be621ba4eb" />
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto h-[420px] w-[88%] overflow-hidden rounded-xl border-[6px] border-background/90 bg-[var(--m-soft)] shadow-2xl lg:h-auto lg:min-h-0 lg:flex-1" data-oid="8d727a6633">
        <img
          key={image}
          src={image}
          alt={`${month.muse} at ${month.sceneLabel} for ${month.name}`}
          className="h-full w-full animate-fade-in object-cover object-[center_25%]"
          onError={(event) => {
            event.currentTarget.hidden = true
          }} data-oid="b7d4dcca8e"
        />
      </div>

      <div className="relative z-10 flex items-end gap-ds-md" data-oid="954ee48df2">
        <div className="w-[45%] max-w-[300px] shrink-0 rounded-lg bg-background/90 p-ds-md shadow-lg backdrop-blur" data-oid="08c0b12bcc">
          <p className="type-caption text-[var(--m-strong)] uppercase" data-oid="71b5ae2bdb">Muse of the month</p>
          <h3 className="type-heading mt-ds-xs text-foreground" data-oid="4e2574030f">{month.muse}</h3>
          <p className="type-caption mt-ds-xs text-muted-foreground" data-oid="136d7d6846">{month.look}</p>
        </div>
        <p className="type-body pb-ds-sm text-primary-foreground italic" data-oid="2d6f2e41ae" data-oid-text-editable="false" data-oid-text-source="text|expression:233c49a859e6|text">“{month.tagline}”</p>
      </div>
    </section>
  )
}
