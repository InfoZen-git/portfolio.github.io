import { ArrowUpRight } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { getIcon } from '../ui/icons'
import HomelabRoutes from './visuals/HomelabRoutes'
import KlyrShowcase from './visuals/KlyrShowcase'

/** Visuels, référencés par la clé `visual` d'un projet. */
const visuals = {
  homelab: HomelabRoutes,
  klyr: KlyrShowcase,
}

export default function ProjectCard({ project }) {
  const Visual = visuals[project.visual]

  return (
    <Reveal as="article" className="rounded-2xl border border-white/8 bg-panel/40 p-5 sm:p-8">
      <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.kind}</p>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-300 text-pretty">{project.summary}</p>

      {Visual && (
        <div className="mt-8">
          <Visual />
        </div>
      )}

      {project.links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.map((link) => {
            const Icon = getIcon(link.icon)
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-3 text-sm font-medium text-slate-300 transition-colors duration-300 hover:border-white/25 hover:text-white"
              >
                <Icon className="size-4" />
                {link.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            )
          })}
        </div>
      )}
    </Reveal>
  )
}
