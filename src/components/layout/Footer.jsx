import { ArrowUp } from 'lucide-react'
import SocialLinks from '../ui/SocialLinks'
import { profile } from '../../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted">
          {profile.firstName} · {profile.brand}, Alsace
        </p>
        <div className="flex items-center gap-2">
          <SocialLinks />
          <a
            href="#hero"
            aria-label="Remonter en haut de page"
            className="flex size-11 items-center justify-center rounded-full text-slate-300 transition-colors duration-300 hover:text-white"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
