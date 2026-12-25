import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { machines, networkSwitch, routes } from '../../../data/homelab'

const SPEED = 420 // pixels par seconde
const network = [
  { id: 'internet', name: 'Internet' },
  { id: 'router', name: 'Routeur' },
  { id: 'switch', name: 'Switch' },
]

/** Position d'un bloc dans le schéma, pour y accrocher les câbles. */
const box = (element) => ({
  x: element.offsetLeft + element.offsetWidth / 2,
  y: element.offsetTop + element.offsetHeight / 2,
  top: element.offsetTop,
  bottom: element.offsetTop + element.offsetHeight,
})

/**
 * Câble du switch vers une machine. Sur mobile les machines tiennent sur deux
 * rangées : celles du bas passent par le couloir central.
 */
function cable(from, to, firstTop, centre) {
  const bus = (from.bottom + firstTop) / 2
  const start = [[from.x, from.bottom], [from.x, bus]]
  if (to.top === firstTop) return [...start, [to.x, bus], [to.x, to.top]]
  const lower = to.top - (firstTop - bus) / 2
  return [...start, [centre, bus], [centre, lower], [to.x, lower], [to.x, to.top]]
}

const toPath = (points) => points.map((point, i) => `${i ? 'L' : 'M'}${point}`).join('')
const lengthOf = (points) =>
  points.slice(1).reduce((sum, [x, y], i) => sum + Math.abs(x - points[i][0]) + Math.abs(y - points[i][1]), 0)

/** Mesure les blocs affichés et en déduit tous les câbles. */
function measure(nodes) {
  const boxes = Object.fromEntries(Object.entries(nodes).map(([id, element]) => [id, box(element)]))
  const { internet, router, switch: sw } = boxes
  const firstTop = Math.min(...machines.map(({ id }) => boxes[id].top))
  const centre = (boxes[machines[0].id].x + boxes[machines[1].id].x) / 2
  return {
    'internet-router': [[internet.x, internet.y], [router.x, router.y]],
    'router-switch': [[router.x, router.y], [sw.x, sw.y]],
    ...Object.fromEntries(
      machines.map(({ id }) => [`switch-${id}`, cable(sw, boxes[id], firstTop, centre)]),
    ),
  }
}

/** Assemble les câbles d'un parcours et note à quel instant chaque étape est atteinte. */
function follow(route, cables) {
  const points = []
  const reached = { [route.path[0]]: 0 }
  let travelled = 0
  route.path.slice(1).forEach((id, i) => {
    const previous = route.path[i]
    const forward = cables[`${previous}-${id}`]
    const segment = forward ?? [...cables[`${id}-${previous}`]].reverse()
    points.push(...segment)
    travelled += lengthOf(segment)
    reached[id] ??= travelled / SPEED
  })
  return { d: toPath(points), reached, duration: travelled / SPEED }
}

function Trace({ d, duration }) {
  const transition = { duration, ease: 'linear' }
  return (
    <>
      <motion.path
        d={d}
        stroke="var(--color-accent)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={transition}
      />
      <motion.path
        d={d}
        stroke="var(--color-accent-soft)"
        strokeWidth="9"
        strokeLinecap="round"
        initial={{ pathLength: 0.001, pathOffset: 0, opacity: 1 }}
        animate={{ pathOffset: 0.999, opacity: 0 }}
        transition={{ ...transition, opacity: { duration: 0.2, delay: duration } }}
      />
    </>
  )
}

function Pills({ label, items, active, onSelect }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === active}
          onClick={() => onSelect(item)}
          className={`min-h-11 rounded-full border px-4 text-sm transition-colors duration-300 ${
            item.id === active
              ? 'border-accent text-white'
              : 'border-white/12 text-slate-400 hover:border-white/25 hover:text-white'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

function MachineDetails({ machine, uses }) {
  const lines = [
    ['Système', machine.os],
    ['Matériel', machine.specs.join(', ')],
  ].filter(([, detail]) => detail)

  return (
    <div aria-live="polite" className="mt-8 border-t border-white/10 pt-7 md:grid md:grid-cols-2 md:gap-12">
      <div>
        <h3 className="font-display text-2xl font-semibold text-white">{machine.name}</h3>
        <p className="mt-1.5 text-slate-300">{machine.role}</p>
        <dl className="mt-5 space-y-3">
          {lines.map(([term, detail]) => (
            <div key={term}>
              <dt className="text-sm text-muted">{term}</dt>
              <dd className="text-slate-200">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-6 md:mt-0">
        <h4 className="text-sm text-muted">Services</h4>
        <ul className="mt-2 divide-y divide-white/10 border-y border-white/10">
          {machine.services.map((service) => (
            <li key={service} className="flex justify-between gap-4 py-2 text-slate-200">
              {service}
              {uses.includes(service) && <span className="text-sm text-accent">utilisé par ce parcours</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Schéma du homelab : on choisit une machine, ou un parcours à suivre. */
export default function HomelabMap() {
  const frame = useRef(null)
  const nodes = useRef({})
  const inView = useInView(frame, { amount: 0.4, once: true })
  const still = useReducedMotion()
  const [cables, setCables] = useState(null)
  const [route, setRoute] = useState(routes[0])
  const [selected, setSelected] = useState('rpi')
  const [run, setRun] = useState(0)

  useEffect(() => {
    const observer = new ResizeObserver(() => setCables(measure(nodes.current)))
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [])

  const trip = cables && inView ? follow(route, cables) : null

  const chooseRoute = (next) => {
    setRoute(next)
    setSelected(next.path.findLast((id) => machines.some((machine) => machine.id === id)))
    setRun(run + 1)
  }

  /** Un bloc s'allume quand la demande l'atteint. */
  const lit = (id) => {
    const at = trip?.reached[id]
    return {
      color: at === undefined ? undefined : '#fff',
      borderColor: at === undefined ? undefined : 'var(--color-accent)',
      transition: `color .3s ${still ? 0 : (at ?? 0)}s, border-color .3s ${still ? 0 : (at ?? 0)}s`,
    }
  }
  const node = (id) => ({
    ref: (element) => {
      if (element) nodes.current[id] = element
    },
    style: lit(id),
  })

  return (
    <div>
      <Pills label="Parcours d'une demande" items={routes} active={route.id} onSelect={chooseRoute} />
      <p className="mt-5 min-h-24 max-w-3xl leading-relaxed text-slate-300 sm:min-h-14">{route.caption}</p>

      <div ref={frame} className="relative isolate mt-6">
        <svg aria-hidden="true" fill="none" className="absolute inset-0 -z-10 size-full">
          {cables &&
            Object.entries(cables).map(([id, points]) => (
              <path key={id} d={toPath(points)} stroke="var(--color-hairline)" strokeWidth="2" />
            ))}
          {trip &&
            (still ? (
              <path d={trip.d} stroke="var(--color-accent)" strokeWidth="2" />
            ) : (
              <Trace key={`${run}-${trip.d}`} d={trip.d} duration={trip.duration} />
            ))}
        </svg>

        <ul className="grid grid-cols-3 gap-6 sm:gap-16 lg:mx-auto lg:max-w-3xl">
          {network.map(({ id, name }) => (
            <li
              key={id}
              {...node(id)}
              className="rounded-md border border-hairline bg-panel py-3 text-center text-sm text-slate-400"
            >
              {name}
            </li>
          ))}
        </ul>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {machines.map((machine) => (
            <li key={machine.id} className="flex">
              <button
                type="button"
                aria-pressed={selected === machine.id}
                onClick={() => setSelected(machine.id)}
                {...node(machine.id)}
                className={`w-full rounded-md border border-hairline p-3 text-left text-slate-300 hover:text-white sm:p-4 ${
                  selected === machine.id ? 'bg-hairline' : 'bg-panel'
                }`}
              >
                <span className="block text-sm leading-snug font-medium sm:text-base">{machine.name}</span>
                <span className="mt-1.5 block text-xs leading-snug text-slate-400 sm:text-sm">{machine.role}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <MachineDetails machine={machines.find(({ id }) => id === selected)} uses={route.uses} />

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
        {networkSwitch} Les parcours sont des simulations pour expliquer le fonctionnement : ils n'affichent pas de
        trafic réel, et les détails du réseau ne sont volontairement pas publiés.
      </p>
    </div>
  )
}
