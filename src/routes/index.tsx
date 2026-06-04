import { createFileRoute } from '@tanstack/react-router'

import { coworkerSections } from '../sections'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:px-12 md:py-28">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/15 via-transparent to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-amber-400/90">
            Una despedida del equipo
          </p>
          <h1 className="mt-4 font-serif text-5xl font-bold tracking-tight text-white md:text-7xl">
            Gracias, Gabriel
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-400">
            Cada compañero tiene su propia sección amplia en esta página. Edita
            tu archivo en{' '}
            <code className="rounded bg-white/10 px-2 py-0.5 text-sm text-amber-200">
              src/sections/
            </code>{' '}
            con textos, fotos, GIFs o lo que quieras compartir con Gabriel.
          </p>
        </div>
      </header>

      <nav
        aria-label="Ir a la sección de cada compañero"
        className="sticky top-0 z-10 border-b border-white/10 bg-stone-950/90 px-4 py-3 backdrop-blur-md"
      >
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2">
          {coworkerSections.map(({ id, shortName }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-stone-300 transition hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-100"
              >
                {shortName}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        {coworkerSections.map(({ id, Component }) => (
          <Component key={id} />
        ))}
      </main>

      <footer className="border-t border-white/10 px-6 py-12 text-center text-sm text-stone-500">
        Hecho con cariño por el equipo · Gabriel, esto va para ti
      </footer>
    </div>
  )
}
