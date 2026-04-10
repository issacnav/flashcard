import { useCallback, useMemo, useState, type ReactNode } from 'react'
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  Settings,
  Share2,
  Shuffle,
  Star,
  TrendingUp,
  Users,
  Volume2,
} from 'lucide-react'
import { HintDiscreteTabs } from '@/components/hint-discrete-tabs'
import { SmoothDropdown } from '@/components/smooth-dropdown'
import { physioCards, sampleDeckMeta } from './data/physioDeck'

const iconProps = { strokeWidth: 1.75, className: 'size-[18px] shrink-0' } as const

function IconButton({
  children,
  label,
  className = '',
}: {
  children: ReactNode
  label: string
  className?: string
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={`ios-chip ios-chip-touch text-fg ${className}`}
    >
      {children}
    </button>
  )
}

function RoundIconButton({
  children,
  label,
}: {
  children: ReactNode
  label: string
}) {
  return (
    <button type="button" title={label} aria-label={label} className="ios-glass-circle">
      {children}
    </button>
  )
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [trackProgress, setTrackProgress] = useState(false)
  const [starred, setStarred] = useState(false)

  const total = physioCards.length
  const card = useMemo(() => physioCards[index], [index])

  const go = useCallback(
    (delta: number) => {
      setFlipped(false)
      setIndex((i) => {
        const n = i + delta
        if (n < 0) return total - 1
        if (n >= total) return 0
        return n
      })
    },
    [total],
  )

  if (!card) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-ios-canvas px-4 font-sans text-[17px] font-normal text-muted">
        Add cards in <code className="mx-1 text-fg">src/data/physioDeck.ts</code>
      </div>
    )
  }

  return (
    <div className="min-h-dvh min-h-[100svh] bg-ios-canvas font-sans text-fg">
      <div className="safe-screen mx-auto flex min-h-[100svh] max-w-5xl flex-col">
        <header className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="min-w-0 flex-1 text-left sm:pr-2">
            <div className="flex flex-col gap-2.5">
              <h1 className="line-clamp-2 text-[1.25rem] leading-snug font-semibold tracking-tight text-fg xs:text-[1.375rem] sm:text-[1.625rem] sm:leading-snug">
                {sampleDeckMeta.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-normal leading-snug text-fg/58 sm:gap-x-4 sm:text-[15px] sm:text-fg/62 md:text-[16px]">
                <span className="inline-flex items-center gap-2">
                  <TrendingUp {...iconProps} />
                  {sampleDeckMeta.studiersToday} studiers today
                </span>
                <span className="inline-flex items-center gap-2">
                  <Star {...iconProps} />
                  Leave the first rating
                </span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:justify-end sm:overflow-visible sm:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <IconButton label="Save" className="gap-1.5 px-3.5 py-[7px] text-[15px] font-medium">
              <Bookmark {...iconProps} className="size-[18px] shrink-0 text-muted" />
              Save
            </IconButton>
            <IconButton label="Groups" className="gap-1.5 px-3.5 py-[7px] text-[15px] font-medium">
              <Users {...iconProps} className="size-[18px] shrink-0 text-muted" />
              Groups
            </IconButton>
            <IconButton label="Share" className="px-3 py-[7px]">
              <Share2 {...iconProps} className="size-[18px] text-muted" />
            </IconButton>
            <SmoothDropdown />
          </div>
        </header>

        <div className="mt-2 flex min-h-0 flex-1 flex-col items-center justify-center sm:mt-4">
          <div className="w-full max-w-[min(100%,34rem)] space-y-3 sm:space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:px-1">
              <HintDiscreteTabs key={card.id} hint={card.hint} />
              <div className="flex shrink-0 justify-end gap-2 sm:pt-0.5">
                <button
                  type="button"
                  className="ios-glass-circle"
                  aria-label="Play audio"
                >
                  <Volume2 {...iconProps} className="size-[18px] text-muted" />
                </button>
                <button
                  type="button"
                  onClick={() => setStarred((s) => !s)}
                  className="ios-glass-circle"
                  aria-label={starred ? 'Remove star' : 'Star card'}
                >
                  <Star
                    strokeWidth={1.75}
                    className={`size-[18px] ${starred ? 'fill-fg text-fg' : 'text-muted'}`}
                  />
                </button>
              </div>
            </div>

            <div className="flashcard-scene w-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setFlipped((f) => !f)
                  }
                }}
                aria-label={flipped ? 'Show term' : 'Show answer'}
                className="ios-card-pressable group relative w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/15 focus-visible:ring-offset-2 focus-visible:ring-offset-ios-canvas"
              >
                <div
                  className="flashcard-flipper relative aspect-[3/2] w-full max-sm:aspect-auto max-sm:min-h-[min(52svh,22rem)] max-sm:max-h-[min(70svh,28rem)]"
                  data-flipped={flipped ? 'true' : 'false'}
                >
                  <div className="flashcard-face ios-flashcard-face absolute inset-0 flex w-full flex-col items-start justify-center gap-3 overflow-y-auto overflow-x-hidden px-5 py-6 text-left transition-[box-shadow] duration-300 max-sm:justify-start max-sm:pt-7 sm:gap-4 sm:px-8 sm:py-8 group-hover:shadow-[0_1px_0_rgb(255_255_255/0.07)_inset,0_20px_56px_rgb(0_0_0/0.42)]">
                    <span className="text-[14px] font-medium tracking-[0.14em] text-muted uppercase sm:text-[13px]">
                      Term
                    </span>
                    <p className="w-full text-pretty text-[1.4375rem] leading-snug font-semibold sm:text-[1.375rem] sm:leading-tight md:text-[1.625rem]">
                      {card.front}
                    </p>
                    <span className="mt-auto w-full pt-2 text-left text-xs font-medium tracking-wide text-muted max-sm:opacity-80 sm:pt-3 sm:text-[11px] sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
                      Tap to flip
                    </span>
                  </div>
                  <div className="flashcard-face flashcard-face--back ios-flashcard-face--back absolute inset-0 flex w-full flex-col items-start justify-center gap-3 overflow-y-auto overflow-x-hidden px-5 py-6 text-left transition-[box-shadow] duration-300 max-sm:justify-start max-sm:pt-7 sm:gap-4 sm:px-8 sm:py-8 group-hover:shadow-[0_1px_0_rgb(255_255_255/0.055)_inset,0_18px_52px_rgb(0_0_0/0.4)]">
                    <span className="text-[14px] font-medium tracking-[0.14em] text-muted uppercase sm:text-[13px]">
                      Answer
                    </span>
                    <p className="w-full text-pretty text-[1.125rem] leading-relaxed font-normal md:text-[1.1875rem]">
                      {card.back}
                    </p>
                    <span className="mt-auto w-full pt-2 text-left text-xs font-medium tracking-wide text-muted max-sm:opacity-80 sm:pt-3 sm:text-[11px] sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
                      Tap to flip
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 pt-0.5">
          <div className="ios-toolbar flex flex-col gap-2.5 p-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:p-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-[14px] font-medium text-muted select-none sm:gap-3 sm:text-[15px]">
              <span className="text-fg/90">Track progress</span>
              <button
                type="button"
                role="switch"
                aria-checked={trackProgress}
                data-on={trackProgress ? 'true' : 'false'}
                onClick={() => setTrackProgress((t) => !t)}
                className="ios-switch-track"
              >
                <span className="ios-switch-thumb" />
              </button>
            </label>

            <div className="ios-pager-pill justify-center sm:mx-auto">
              <button
                type="button"
                onClick={() => go(-1)}
                className="ios-pager-btn"
                aria-label="Previous card"
              >
                <ChevronLeft strokeWidth={1.6} className="size-[21px]" />
              </button>
              <span
                key={index}
                className="ios-counter min-w-[4.5rem] text-center text-[14px] font-medium tabular-nums text-fg sm:text-[15px]"
              >
                {index + 1} / {total}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                className="ios-pager-btn"
                aria-label="Next card"
              >
                <ChevronRight strokeWidth={1.6} className="size-[21px]" />
              </button>
            </div>

            <div className="flex justify-center gap-2 sm:justify-end">
              <RoundIconButton label="Autoplay">
                <Play strokeWidth={1.6} className="size-[21px] fill-current" />
              </RoundIconButton>
              <RoundIconButton label="Shuffle">
                <Shuffle strokeWidth={1.6} className="size-[21px]" />
              </RoundIconButton>
              <RoundIconButton label="Settings">
                <Settings strokeWidth={1.6} className="size-[21px]" />
              </RoundIconButton>
              <RoundIconButton label="Full screen">
                <Maximize2 strokeWidth={1.6} className="size-[21px]" />
              </RoundIconButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
