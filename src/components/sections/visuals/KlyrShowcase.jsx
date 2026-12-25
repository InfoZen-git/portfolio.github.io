import { motion } from 'framer-motion'
import dashboard from '../../../assets/klyr-dashboard.webp'
import { klyr } from '../../../data/site'
import { easeOut, viewportOnce } from '../../../lib/motion'

/** Vraie capture de Klyr, puis le détail des modules et de la dernière version. */
export default function KlyrShowcase() {
  const most = Math.max(...klyr.modules.map((module) => module.count))

  return (
    <>
      <figure>
        <img
          src={dashboard}
          width="1399"
          height="912"
          loading="lazy"
          alt="Tableau de bord de Klyr : score de performance, charge du processeur, mémoire, disque et carte graphique"
          className="h-auto w-full rounded-lg border border-white/10"
        />
        <figcaption className="mt-3 text-sm text-muted">
          Le tableau de bord, capturé sur la v2.3.
        </figcaption>
      </figure>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <h4 className="font-medium text-white">Les 44 réglages, par module</h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {klyr.modules.map((module, index) => (
              <li key={module.name}>
                <span className="flex justify-between">
                  {module.name}
                  <span className="tabular-nums">{module.count}</span>
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: module.count / most }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.8, ease: easeOut, delay: index * 0.06 }}
                  className="mt-1.5 block h-0.5 origin-left bg-accent"
                />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-white">Nouveau dans la 2.5</h4>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-muted">
            {klyr.news.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            {klyr.benchmark} Le gain dépend de la machine.
          </p>
        </div>
      </div>
    </>
  )
}
