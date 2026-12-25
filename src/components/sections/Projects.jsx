import KlyrShowcase from './visuals/KlyrShowcase'
import ProjectFacts from './ProjectFacts'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <Section id="projets">
      <SectionHeading
        title="Projets"
        description="Un logiciel publié, et des projets que j'utilise ou que je teste chez moi. L'état réel de chacun est indiqué."
      />

      <KlyrShowcase />

      {projects.map((project) => (
        <Reveal
          as="article"
          key={project.id}
          className="border-t border-white/10 py-12 lg:grid lg:grid-cols-[20rem_1fr] lg:gap-16"
        >
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">{project.name}</h3>
            <p className="mt-2 text-sm text-accent">{project.state}</p>
          </div>
          <div className="mt-5 lg:mt-0">
            <p className="text-lg leading-relaxed text-slate-200">{project.summary}</p>
            <ProjectFacts project={project} />
            {project.link && (
              <div className="mt-7">
                <Button href={project.link.href} variant="secondary">
                  {project.link.label}
                </Button>
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </Section>
  )
}
