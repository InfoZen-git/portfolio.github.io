import { getIcon } from './icons'
import { socials } from '../../data/profile'

/** Liens vers les réseaux : icônes seules, ou icône et nom avec `labels`. */
export default function SocialLinks({ labels = false, className = '' }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socials.map(({ id, label, href }) => {
        const Icon = getIcon(id)
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={labels ? undefined : label}
              className={`flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-white/10 text-sm text-slate-300 transition-colors duration-300 hover:border-white/25 hover:text-white ${
                labels ? 'px-5' : 'w-11'
              }`}
            >
              <Icon className="size-4" />
              {labels && label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
