import { motion } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Marquee from '../ui/Marquee'
import { about } from '../../data/site'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading title={about.heading} />

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger(0.14)}
          className="flex flex-col gap-5 lg:col-span-7"
        >
          {about.paragraphs.map((paragraph) => (
            <motion.p
              key={paragraph}
              variants={fadeUp}
              className="text-base leading-relaxed text-slate-300 text-pretty sm:text-lg"
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        <Reveal className="lg:col-span-5">
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {about.facts.map((fact) => (
              <div key={fact.term} className="flex gap-6 py-4">
                <dt className="w-20 shrink-0 text-muted">{fact.term}</dt>
                <dd className="text-slate-200">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-14">
        <h3 className="mb-4 text-slate-300">Ce que j'utilise</h3>
        <Marquee items={about.stack} />
      </Reveal>
    </Section>
  )
}
