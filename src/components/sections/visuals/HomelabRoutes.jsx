import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { homelab } from '../../../data/site'

const { devices, hosts, cables, routes } = homelab
const HOP_DURATION = 0.9
const names = Object.fromEntries(
  [...devices, ...hosts, ...hosts.flatMap((host) => host.services)].map((n) => [n.id, n.label]),
)

/** Un tracé qui se dessine, précédé d'un point : la requête qui avance. */
function Trace({ d, delay }) {
  const transition = { duration: HOP_DURATION * 1.6, delay, ease: 'easeInOut' }

  return (
    <>
      <motion.path
        d={d}
        stroke="var(--color-accent)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ ...transition, opacity: { duration: 0.01, delay } }}
      />
      <motion.path
        d={d}
        stroke="var(--color-accent-soft)"
        strokeWidth="9"
        strokeLinecap="round"
        initial={{ pathLength: 0.001, pathOffset: 0, opacity: 0 }}
        animate={{ pathOffset: 0.999, opacity: [0, 1, 1, 0] }}
        transition={{ ...transition, opacity: { ...transition, times: [0, 0.05, 0.92, 1] } }}
      />
    </>
  )
}

function Diagram({ route, still }) {
  /** Un élément s'allume quand la requête l'atteint. */
  const lit = (id) => {
    const hop = route.hops.indexOf(id)
    return {
      fill: hop < 0 ? 'var(--color-muted)' : '#ffffff',
      transition: `fill 0.3s ${still || hop < 0 ? 0 : hop * HOP_DURATION}s`,
    }
  }

  return (
    <svg viewBox="0 0 960 400" aria-hidden="true" className="h-auto w-full" fontSize="14">
      <g fill="none" stroke="var(--color-hairline)" strokeWidth="2">
        {cables.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g fill="none" key={route.id}>
        {route.segments.map((d, index) =>
          still ? (
            <path key={d} d={d} stroke="var(--color-accent)" strokeWidth="2" />
          ) : (
            <Trace key={d} d={d} delay={index * HOP_DURATION * 1.6} />
          ),
        )}
      </g>

      {devices.map((device) => (
        <g key={device.id}>
          <rect
            x={device.x}
            y={device.y - 20}
            width={device.w}
            height="40"
            rx="4"
            fill="var(--color-panel)"
            stroke="#3a3d47"
          />
          <text x={device.x + device.w / 2} y={device.y + 5} textAnchor="middle" style={lit(device.id)}>
            {device.label}
          </text>
        </g>
      ))}
      <text x="185" y="134" fill="var(--color-muted)" fontSize="13">
        Tailscale
      </text>

      {hosts.map((host) => (
        <g key={host.id}>
          <rect x={host.x} y="110" width="240" height="260" rx="6" fill="none" stroke="#3a3d47" />
          <text x={host.x + 44} y="150" fontWeight="600" fontSize="15" style={lit(host.id)}>
            {host.label}
          </text>
          {host.services.map((service) => (
            <g key={service.id}>
              <circle cx={host.x + 22} cy={service.y} r="4" style={lit(service.id)} />
              <text x={host.x + 44} y={service.y + 5} style={lit(service.id)}>
                {service.label}
              </text>
              <text
                x={host.x + 228}
                y={service.y + 5}
                textAnchor="end"
                fontSize="12"
                fill="var(--color-muted)"
              >
                {service.detail}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

/** Sur petit écran, le schéma serait illisible : mêmes machines, en liste. */
function HostList({ route }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {hosts.map((host) => (
        <div key={host.id}>
          <h4 className="font-medium text-white">{host.label}</h4>
          <ul className="mt-2 divide-y divide-white/10 border-y border-white/10 text-sm">
            {host.services.map((service) => (
              <li
                key={service.id}
                className={`flex justify-between gap-4 py-2.5 transition-colors duration-300 ${
                  route.hops.includes(service.id) ? 'text-accent' : 'text-slate-300'
                }`}
              >
                {service.label}
                <span className="text-muted">{service.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** Homelab : on choisit un trajet, la requête le parcourt machine par machine. */
export default function HomelabRoutes() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const still = Boolean(useReducedMotion())
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const route = routes[active]

  // Les trajets défilent seuls jusqu'au premier choix du visiteur.
  useEffect(() => {
    if (!auto || !inView || still) return
    const timer = setTimeout(() => setActive((active + 1) % routes.length), 5500)
    return () => clearTimeout(timer)
  }, [active, auto, inView, still])

  return (
    <div ref={ref}>
      <div className="flex flex-wrap gap-2">
        {routes.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => {
              setActive(index)
              setAuto(false)
            }}
            className={`min-h-11 rounded-full border px-4 text-sm transition-colors duration-300 ${
              index === active
                ? 'border-accent text-white'
                : 'border-white/12 text-slate-400 hover:border-white/25 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-24 sm:min-h-16">
        <p className="text-sm text-accent">{route.hops.map((id) => names[id]).join(' → ')}</p>
        <p className="mt-1 text-slate-300">{route.caption}</p>
      </div>

      <div className="mt-4 hidden lg:block">
        <Diagram route={route} still={still} />
      </div>
      <div className="mt-4 lg:hidden">
        <HostList route={route} />
      </div>
    </div>
  )
}
