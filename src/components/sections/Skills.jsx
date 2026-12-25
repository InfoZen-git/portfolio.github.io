import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Tech from '../ui/Tech'
import { skillContexts, skills } from '../../data/profile'

const columns = 'lg:grid lg:grid-cols-[9.5rem_1fr_1.4fr_1fr_1fr] lg:gap-6'

export default function Skills() {
  return (
    <Section id="competences">
      <SectionHeading
        title="Compétences"
        description="Classées selon l'endroit où je les pratique. Une même compétence peut apparaître à plusieurs endroits."
      />

      <div className="mt-14">
        <div aria-hidden="true" className={`hidden pb-3 text-sm text-muted ${columns}`}>
          <span />
          {skillContexts.map((context) => (
            <span key={context.id}>{context.label}</span>
          ))}
        </div>

        {skills.map((skill) => (
          <Reveal key={skill.domain} className={`border-t border-white/10 py-7 ${columns}`}>
            <h3 className="font-display text-lg leading-snug font-semibold text-white">{skill.domain}</h3>
            {skillContexts.map((context) => (
              <div key={context.id} className={skill[context.id] ? 'mt-5 lg:mt-0' : 'hidden lg:block'}>
                {skill[context.id] && (
                  <>
                    <h4 className="text-sm text-muted lg:sr-only">{context.label}</h4>
                    <ul
                      className={`mt-2 flex flex-wrap gap-x-5 gap-y-2 lg:mt-0.5 ${
                        context.id === 'learning' ? 'text-slate-400' : 'text-slate-200'
                      }`}
                    >
                      {skill[context.id].map((name) => (
                        <li key={name}>
                          <Tech name={name} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            ))}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
