import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { journey } from '../../data/profile'

export default function Journey() {
  return (
    <Section id="parcours">
      <SectionHeading
        title="Parcours"
        description="J'apprends en cours, et je mets en pratique au service informatique d'une mairie."
      />

      <ol className="mt-14">
        {journey.map((step) => (
          <Reveal
            as="li"
            key={step.title}
            className="relative border-l border-hairline pb-14 pl-7 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-8 md:pl-10"
          >
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[5px] size-[9px] rounded-full border border-accent ${
                step.planned ? 'bg-void' : 'bg-accent'
              }`}
            />
            <p className="text-sm text-muted md:pt-1">{step.period}</p>
            <div>
              <h3 className="mt-1 font-display text-xl font-semibold text-white md:mt-0 md:text-2xl">{step.title}</h3>
              <p className="mt-1.5 max-w-2xl text-slate-400">{step.place}</p>

              {step.groups && (
                <div className="mt-7 grid gap-8 lg:grid-cols-2">
                  {step.groups.map((group) => (
                    <div key={group.name}>
                      <h4 className="font-medium text-slate-200">{group.name}</h4>
                      <ul className="mt-3 space-y-2 text-slate-300">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
