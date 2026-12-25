import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import ParticleField from '../background/ParticleField'
import MagneticButton from '../ui/MagneticButton'
import { getIcon } from '../ui/icons'
import { profile, socials } from '../../data/site'
import { easeOut, stagger } from '../../lib/motion'

const INTRO_DELAY = 0.35

/** Lettres du titre : chaque caractère remonte derrière son propre masque. */
const letterVariants = {
  hidden: { y: '110%' },
  show: (index) => ({
    y: '0%',
    transition: { duration: 0.9, ease: easeOut, delay: INTRO_DELAY + index * 0.055 },
  }),
}

/** Titre révélé lettre par lettre derrière un masque. */
function MaskedTitle({ text, className = '' }) {
  return (
    <span className={`flex flex-wrap justify-center ${className}`}>
      {text.split('').map((char, index) => (
        <span key={index} className="overflow-hidden py-[0.08em]">
          <motion.span custom={index} variants={letterVariants} className="inline-block">
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '38%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-28 pb-20 sm:px-8"
    >
      {/* Arrière-plan animé */}
      <motion.div
        style={reduceMotion ? undefined : { y: backgroundY, scale: backgroundScale }}
        className="absolute inset-0"
      >
        <ParticleField />
        <div className="absolute inset-0 bg-gradient-to-b from-void/20 via-transparent to-void" />
      </motion.div>

      {/* Contenu */}
      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        initial="hidden"
        animate="show"
        variants={stagger(0.12, INTRO_DELAY)}
        className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
      >
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
          }}
          className="mb-5 text-base text-slate-300 sm:text-lg"
        >
          {profile.role}
        </motion.p>

        {/* La marque porte le titre, le prénom passe en signature discrète. */}
        <h1 className="font-display text-[clamp(3rem,13vw,8.5rem)] leading-[0.95] font-bold tracking-tight text-white">
          <MaskedTitle text={profile.brand} />
        </h1>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 10 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: easeOut, delay: INTRO_DELAY + 0.55 },
            },
          }}
          className="mt-4 text-sm text-muted"
        >
          by {profile.firstName}
        </motion.p>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: easeOut, delay: INTRO_DELAY + 0.7 },
            },
          }}
          className="mt-8 max-w-xl text-base leading-relaxed text-slate-400 text-pretty sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        {/* Actions */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: easeOut, delay: INTRO_DELAY + 0.85 },
            },
          }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <MagneticButton
            href="#projects"
            className="inline-flex items-center rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-void transition-colors duration-300 hover:bg-white"
          >
            Voir mes projets
          </MagneticButton>

          <MagneticButton
            href="#content"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-slate-300 transition-colors duration-300 hover:border-white/25 hover:text-white"
          >
            Découvrir mon contenu
          </MagneticButton>
        </motion.div>

        {/* Réseaux */}
        <motion.ul
          variants={stagger(0.07, 0.5)}
          className="mt-12 flex items-center gap-3"
        >
          {socials.map((social) => {
            const Icon = getIcon(social.icon)
            return (
              <motion.li
                key={social.id}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.8 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easeOut } },
                }}
              >
                <motion.a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  className="flex size-11 items-center justify-center rounded-full border border-white/8 text-slate-400 transition-colors duration-300 hover:border-white/20 hover:text-slate-200"
                >
                  <Icon className="size-4" />
                </motion.a>
              </motion.li>
            )
          })}
        </motion.ul>
      </motion.div>
    </section>
  )
}
