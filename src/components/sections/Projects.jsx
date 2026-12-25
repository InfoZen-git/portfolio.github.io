import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from './ProjectCard'
import { projects } from '../../data/site'

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading title="Projets" />

      <div className="mt-10 grid gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
