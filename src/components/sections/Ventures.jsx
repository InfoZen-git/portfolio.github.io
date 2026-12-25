import logo from '../../assets/infozen-logo.webp'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { infozen, saas } from '../../data/content'

function List({ title, items }) {
  return (
    <>
      <h4 className="mt-7 text-sm text-muted">{title}</h4>
      <ul className="mt-2 divide-y divide-white/10 border-y border-white/10 text-slate-200">
        {items.map((item) => (
          <li key={item} className="py-2">
            {item}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function Ventures() {
  return (
    <Section id="entrepreneuriat">
      <SectionHeading
        title="Entrepreneuriat"
        description="Deux projets séparés : InfoZen, déjà en activité, et un logiciel pour les entreprises encore en développement."
      />

      <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-white/10">
        <Reveal as="article" className="lg:pr-14">
          <h3 className="flex h-10 items-center">
            <img src={logo} alt="InfoZen" width="960" height="200" loading="lazy" className="h-8 w-auto" />
          </h3>
          <p className="mt-3 text-sm text-accent">En activité, en Alsace</p>
          <p className="mt-5 leading-relaxed text-slate-300 lg:min-h-28">{infozen.summary}</p>
          <List title="Prestations disponibles" items={infozen.services} />
          <List title="À suivre en ligne" items={infozen.shared} />
        </Reveal>

        <Reveal as="article" className="lg:pl-14">
          <h3 className="flex min-h-10 items-center font-display text-2xl font-semibold text-white">{saas.title}</h3>
          <p className="mt-3 text-sm text-accent">{saas.state}</p>
          <p className="mt-5 leading-relaxed text-slate-300 lg:min-h-28">{saas.summary}</p>
          <List title="Compétences mobilisées" items={saas.covers} />
        </Reveal>
      </div>
    </Section>
  )
}
