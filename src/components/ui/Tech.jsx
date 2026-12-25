import { techIcons } from './techIcons'

/** Nom d'une technologie, précédé de son vrai logo quand il existe. */
export default function Tech({ name }) {
  return (
    <span className="inline-flex items-center gap-2">
      {techIcons[name] && (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="size-4 shrink-0 text-accent">
          <path d={techIcons[name]} />
        </svg>
      )}
      {name}
    </span>
  )
}
