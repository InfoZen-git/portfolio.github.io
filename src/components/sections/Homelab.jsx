import HomelabMap from './visuals/HomelabMap'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'

export default function Homelab() {
  return (
    <Section id="homelab">
      <SectionHeading
        title="Homelab"
        description="Sept machines à la maison : un Lenovo, un serveur ZimaOS et cinq Raspberry Pi, dont quatre en cluster. Choisis une machine pour voir ce qu'elle fait, ou un parcours pour suivre une demande."
      />
      <Reveal className="mt-12">
        <HomelabMap />
      </Reveal>
    </Section>
  )
}
