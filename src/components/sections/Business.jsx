import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { getIcon } from '../ui/icons'
import { channels, saas, services } from '../../data/site'

const plaque = 'flex flex-col rounded-2xl border border-white/8 p-6 sm:p-8'

/** Mot barré jusqu'à l'annonce. */
function Redacted({ className }) {
  return (
    <span className={`inline-block h-[1.1em] bg-slate-300 align-text-bottom ${className}`}>
      <span className="sr-only">(masqué)</span>
    </span>
  )
}

export default function Business() {
  return (
    <Section id="business">
      <SectionHeading title="Business" />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Reveal as="article" className={`${plaque} bg-panel`}>
          <h3 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
            Info<span className="text-accent">Zen</span>
          </h3>
          <p className="mt-6 leading-relaxed text-slate-300 text-pretty">
            Ma marque. Les vidéos, le Discord et les logiciels sortent sous ce nom.
          </p>
          <ul className="mt-auto grid grid-cols-2 gap-x-6 pt-8 text-sm">
            {channels.map((channel) => {
              const Icon = getIcon(channel.icon)
              return (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex min-h-11 items-center gap-2.5 border-t border-white/10 text-slate-300 transition-colors duration-300 hover:text-white"
                  >
                    <Icon className="size-4 shrink-0" />
                    {channel.id === 'youtube' ? 'YouTube' : channel.name}
                  </a>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal as="article" delay={0.1} className={`${plaque} border-dashed border-white/20`}>
          <h3 className="font-display text-2xl font-semibold text-white">{saas.title}</h3>
          <p className="mt-1 text-sm text-accent">{saas.status}</p>
          <p className="mt-8 text-xl leading-loose text-slate-200">
            Il s'appelle <Redacted className="w-32" /> et il sert à <Redacted className="w-44" />.
          </p>
          <p className="mt-auto pt-6 leading-relaxed text-slate-300 text-pretty">{saas.summary}</p>
        </Reveal>
      </div>

      <Reveal as="ul" className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {services.map((service) => (
          <li key={service.id} className="grid gap-2 py-6 md:grid-cols-2 md:gap-10">
            <h3 className="text-lg font-medium text-white">{service.title}</h3>
            <p className="leading-relaxed text-slate-400">{service.summary}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  )
}
