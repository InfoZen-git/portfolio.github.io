import { Download } from 'lucide-react'
import dashboard from '../../../assets/klyr-dashboard.webp'
import { klyr } from '../../../data/projects'
import Button from '../../ui/Button'
import Reveal from '../../ui/Reveal'
import { getIcon } from '../../ui/icons'
import ProjectFacts from '../ProjectFacts'

const Github = getIcon('github')
const total = klyr.modules.reduce((sum, module) => sum + module.count, 0)
const points = (value) => value.toLocaleString('fr-FR')

export default function KlyrShowcase() {
  return (
    <article className="mt-14 pb-14">
      <Reveal className="lg:grid lg:grid-cols-[20rem_1fr] lg:gap-16">
        <div>
          <h3 className="font-display text-4xl font-semibold text-white">{klyr.name}</h3>
          <p className="mt-2 text-sm text-accent">
            {klyr.state}, version {klyr.version}
          </p>
        </div>
        <div className="mt-5 lg:mt-0">
          <p className="text-lg leading-relaxed text-slate-200 sm:text-xl">{klyr.summary}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href={klyr.download}>
              <Download aria-hidden="true" className="size-4" />
              Télécharger Klyr
            </Button>
            <Button href={klyr.source} variant="secondary">
              <Github className="size-4" />
              Voir le code sur GitHub
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted">{klyr.license}</p>
        </div>
      </Reveal>

      <Reveal as="figure" className="mt-12">
        <img
          src={dashboard}
          width="1399"
          height="912"
          loading="lazy"
          alt="Tableau de bord de Klyr : score de performance, charge du processeur, mémoire, disque et carte graphique"
          className="h-auto w-full rounded-lg border border-white/10"
        />
        <figcaption className="mt-3 text-sm text-muted">
          Le tableau de bord, capturé sur la version 2.3. L'interface actuelle peut différer.
        </figcaption>
      </Reveal>

      <Reveal className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div>
          <ProjectFacts project={klyr} />
          <h4 className="mt-8 text-sm text-muted">Vie privée et connexions</h4>
          <p className="mt-1 leading-relaxed text-slate-300">{klyr.network}</p>
        </div>

        <div className="lg:mt-6">
          <h4 className="text-sm text-muted">Les {total} optimisations, par module</h4>
          <ul className="mt-2 divide-y divide-white/10 border-y border-white/10 text-slate-200">
            {klyr.modules.map((module) => (
              <li key={module.name} className="flex justify-between py-2">
                {module.name}
                <span className="text-slate-400 tabular-nums">{module.count}</span>
              </li>
            ))}
          </ul>

          <h4 className="mt-8 text-sm text-muted">Un test sous 3DMark</h4>
          <p className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
            {points(klyr.benchmark.before)} à {points(klyr.benchmark.after)}
          </p>
          <p className="mt-1 text-slate-300">{klyr.benchmark.gain}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Mesuré sur {klyr.benchmark.setup}. Le résultat dépend de la machine et n'est pas garanti.
          </p>
        </div>
      </Reveal>
    </article>
  )
}
