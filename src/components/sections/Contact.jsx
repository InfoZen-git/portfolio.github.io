import { Download, Mail } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { getIcon } from '../ui/icons'
import { profile, socials } from '../../data/profile'

const Github = getIcon('github')

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        align="center"
        title="Me contacter"
        description="Pour une alternance, un projet ou un problème de PC, le plus simple est de m'écrire."
      />
      <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href={`mailto:${profile.email}`}>
          <Mail aria-hidden="true" className="size-4" />
          {profile.email}
        </Button>
        {profile.cv && (
          <Button href={import.meta.env.BASE_URL + profile.cv} variant="secondary" download>
            <Download aria-hidden="true" className="size-4" />
            Télécharger mon CV
          </Button>
        )}
        <Button href={socials.find(({ id }) => id === 'github').href} variant="secondary">
          <Github className="size-4" />
          Mon GitHub
        </Button>
      </Reveal>
    </Section>
  )
}
