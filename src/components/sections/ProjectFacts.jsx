import Tech from '../ui/Tech'

/** Problème, solution, rôle et technologies : la partie commune à chaque fiche. */
export default function ProjectFacts({ project }) {
  return (
    <dl className="mt-6 grid gap-x-10 gap-y-5 leading-relaxed text-slate-300 md:grid-cols-2 md:grid-rows-[auto_1fr_auto]">
      <div>
        <dt className="text-sm text-muted">Le problème</dt>
        <dd className="mt-1">{project.problem}</dd>
      </div>
      <div className="md:row-span-2">
        <dt className="text-sm text-muted">La solution</dt>
        <dd className="mt-1">{project.solution}</dd>
      </div>
      <div>
        <dt className="text-sm text-muted">Mon rôle</dt>
        <dd className="mt-1">{project.role}</dd>
      </div>
      <div className="md:col-span-2">
        <dt className="text-sm text-muted">Technologies</dt>
        <dd className="mt-1.5 flex flex-wrap gap-x-5 gap-y-2">
          {project.tech.map((name) => (
            <Tech key={name} name={name} />
          ))}
        </dd>
      </div>
    </dl>
  )
}
