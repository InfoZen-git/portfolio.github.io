import Button from '../ui/Button'
import SocialLinks from '../ui/SocialLinks'
import { profile } from '../../data/profile'

/** Animé en CSS : le texte s'affiche avant même le chargement de React. */
export default function Hero() {
  return (
    <section id="hero" className="flex min-h-[100svh] flex-col px-5 pt-28 pb-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center text-center">
        <h1 className="font-display leading-[0.95] font-bold tracking-tight text-white">
          <span className="flex justify-center overflow-hidden py-[0.08em] text-[clamp(3.25rem,14vw,9rem)]">
            {[...profile.brand].map((letter, index) => (
              <span key={index} className="animate-letter" style={{ animationDelay: `${index * 45}ms` }}>
                {letter}
              </span>
            ))}
          </span>
          <span className="mt-3 block font-sans text-sm leading-normal font-normal tracking-normal text-muted">
            by {profile.firstName}
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-300 text-pretty sm:text-xl">
          {profile.headline}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="#projets">Voir mes projets</Button>
          <Button href="#contact" variant="secondary">
            Me contacter
          </Button>
        </div>
        <SocialLinks className="mt-8 justify-center" />
      </div>

      <dl className="mx-auto mt-14 grid w-full max-w-6xl gap-x-8 gap-y-5 border-t border-white/10 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
        {profile.facts.map(({ term, detail }) => (
          <div key={term}>
            <dt className="text-muted">{term}</dt>
            <dd className="mt-1 text-slate-200">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
