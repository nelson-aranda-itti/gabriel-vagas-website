import type { ReactNode } from 'react'

type SectionShellProps = {
  id: string
  name: string
  tagline: string
  accent:
    | 'amber'
    | 'sky'
    | 'rose'
    | 'emerald'
    | 'violet'
    | 'orange'
    | 'teal'
    | 'fuchsia'
    | 'lime'
    | 'cyan'
    | 'indigo'
    | 'pink'
    | 'yellow'
    | 'red'
    | 'blue'
  emoji: string
  children: ReactNode
}

const accentBorder = {
  amber: 'border-amber-400',
  sky: 'border-sky-400',
  rose: 'border-rose-400',
  emerald: 'border-emerald-400',
  violet: 'border-violet-400',
  orange: 'border-orange-400',
  teal: 'border-teal-400',
  fuchsia: 'border-fuchsia-400',
  lime: 'border-lime-400',
  cyan: 'border-cyan-400',
  indigo: 'border-indigo-400',
  pink: 'border-pink-400',
  yellow: 'border-yellow-400',
  red: 'border-red-400',
  blue: 'border-blue-400',
} as const

const accentText = {
  amber: 'text-amber-400/90',
  sky: 'text-sky-400/90',
  rose: 'text-rose-400/90',
  emerald: 'text-emerald-400/90',
  violet: 'text-violet-400/90',
  orange: 'text-orange-400/90',
  teal: 'text-teal-400/90',
  fuchsia: 'text-fuchsia-400/90',
  lime: 'text-lime-400/90',
  cyan: 'text-cyan-400/90',
  indigo: 'text-indigo-400/90',
  pink: 'text-pink-400/90',
  yellow: 'text-yellow-400/90',
  red: 'text-red-400/90',
  blue: 'text-blue-400/90',
} as const

export function SectionShell({
  id,
  name,
  tagline,
  accent,
  emoji,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 min-h-[85vh] border-b border-white/10 px-6 py-20 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto w-full max-w-5xl">
        <header
          className={`flex items-start gap-5 border-l-4 pl-6 md:gap-6 md:pl-10 ${accentBorder[accent]}`}
        >
          <span className="text-4xl md:text-5xl" aria-hidden>
            {emoji}
          </span>
          <div>
            <h2 className="font-serif text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              {name}
            </h2>
            <p
              className={`mt-2 text-sm uppercase tracking-[0.25em] md:text-base ${accentText[accent]}`}
            >
              {tagline}
            </p>
          </div>
        </header>

        <div className="section-content mt-14 min-h-[50vh] w-full md:mt-20">
          {children}
        </div>
      </div>
    </section>
  )
}
