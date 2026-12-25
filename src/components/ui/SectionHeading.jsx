import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

/** Titre de section, avec une phrase d'introduction optionnelle. */
export default function SectionHeading({ title, description, align = 'left' }) {
  return (
    <motion.header
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={stagger(0.09)}
      className={`flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start'}`}
    >
      <motion.h2
        variants={fadeUp}
        className="max-w-3xl font-display text-3xl leading-[1.15] font-semibold text-white text-balance sm:text-4xl md:text-5xl"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className="max-w-2xl text-base leading-relaxed text-slate-400 text-pretty sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </motion.header>
  )
}
