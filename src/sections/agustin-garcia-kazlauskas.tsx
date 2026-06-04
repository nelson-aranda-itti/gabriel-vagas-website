import { SectionShell } from './SectionShell'

export function AgustinGarciaKazlauskasSection() {
  return (
    <SectionShell
      id="agustin-garcia-kazlauskas"
      name="Agustín García Kazlauskas"
      tagline="Tu turno de brillar"
      accent="amber"
      emoji="☀️"
    >
      <p className="text-stone-400">
        <strong className="text-stone-200">Agustín García Kazlauskas</strong> —
        aquí va tu contenido: párrafos, listas, fotos, GIFs, videos… Usa HTML
        normal dentro de este componente (por ejemplo{' '}
        <code className="text-amber-200/80">&lt;img src=&quot;...&quot; alt=&quot;...&quot; /&gt;</code>
        ).
      </p>
    </SectionShell>
  )
}
