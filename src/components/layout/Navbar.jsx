import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav } from '../../data/profile'
import useActiveSection from '../../hooks/useActiveSection'
import { easeOut } from '../../lib/motion'

const sectionIds = nav.map((item) => item.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    if (!menuOpen) return
    const close = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menuOpen])

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 40))

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'border-white/10 bg-abyss/95 shadow-lg shadow-black/40 backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          {/* Simple signature typographique : pas de bloc logo. */}
          <a
            href="#hero"
            className="-my-3 py-3 font-display text-[15px] font-semibold tracking-tight text-white transition-colors duration-300 hover:text-slate-300"
          >
            Info<span className="text-accent">Zen</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-3 text-sm transition-colors duration-300 ${
                    active === item.id ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-void/95 backdrop-blur-xl lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.ul
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
              }}
              className="flex min-h-full flex-col items-center justify-center gap-2 px-8 py-24"
            >
              {nav.map((item) => (
                <motion.li
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
                  }}
                  className="w-full max-w-xs"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="block w-full rounded-xl border border-white/5 px-6 py-3 text-center font-display text-xl font-medium text-slate-200 transition-colors duration-300 hover:border-white/20 hover:text-white"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
