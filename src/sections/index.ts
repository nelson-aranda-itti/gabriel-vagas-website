import { AgustinGarciaKazlauskasSection } from './agustin-garcia-kazlauskas'
import { AgustinJordiRojasSection } from './agustin-jordi-rojas'
import { AstridDivianaHernandezDiazSection } from './astrid-diviana-hernandez-diaz'
import { BelenEscobarSection } from './belen-escobar'
import { ChristopherRoldanSanchezSection } from './christopher-roldan-sanchez'
import { EzequielArielMonteleoneSection } from './ezequiel-ariel-monteleone'
import { IgnacioIrigoitiaSection } from './ignacio-irigoitia'
import { JoseCandiaSection } from './jose-candia'
import { KevinEspinolaSection } from './kevin-espinola'
import { LucasGermanAndradaSection } from './lucas-german-andrada'
import { MatiasBaezSection } from './matias-baez'
import { MiguelAngelCentellasLeonSection } from './miguel-angel-centellas-leon'
import { NelsonArandaSection } from './nelson-aranda'
import { PabloAndresGallardoSection } from './pablo-andres-gallardo'
import { RoyDavidCuencaUrdanetaSection } from './roy-david-cuenca-urdaneta'

export const coworkerSections = [
  {
    id: 'agustin-garcia-kazlauskas',
    shortName: 'Agustín G. K.',
    Component: AgustinGarciaKazlauskasSection,
  },
  {
    id: 'agustin-jordi-rojas',
    shortName: 'Agustín J. R.',
    Component: AgustinJordiRojasSection,
  },
  {
    id: 'astrid-diviana-hernandez-diaz',
    shortName: 'Astrid H.',
    Component: AstridDivianaHernandezDiazSection,
  },
  { id: 'belen-escobar', shortName: 'Belén E.', Component: BelenEscobarSection },
  {
    id: 'christopher-roldan-sanchez',
    shortName: 'Christopher R.',
    Component: ChristopherRoldanSanchezSection,
  },
  {
    id: 'ezequiel-ariel-monteleone',
    shortName: 'Ezequiel M.',
    Component: EzequielArielMonteleoneSection,
  },
  {
    id: 'ignacio-irigoitia',
    shortName: 'Ignacio I.',
    Component: IgnacioIrigoitiaSection,
  },
  { id: 'jose-candia', shortName: 'José C.', Component: JoseCandiaSection },
  {
    id: 'kevin-espinola',
    shortName: 'Kevin E.',
    Component: KevinEspinolaSection,
  },
  {
    id: 'lucas-german-andrada',
    shortName: 'Lucas A.',
    Component: LucasGermanAndradaSection,
  },
  { id: 'matias-baez', shortName: 'Matías B.', Component: MatiasBaezSection },
  {
    id: 'miguel-angel-centellas-leon',
    shortName: 'Miguel C.',
    Component: MiguelAngelCentellasLeonSection,
  },
  {
    id: 'nelson-aranda',
    shortName: 'Nelson A.',
    Component: NelsonArandaSection,
  },
  {
    id: 'pablo-andres-gallardo',
    shortName: 'Pablo G.',
    Component: PabloAndresGallardoSection,
  },
  {
    id: 'roy-david-cuenca-urdaneta',
    shortName: 'Roy C.',
    Component: RoyDavidCuencaUrdanetaSection,
  },
] as const
