import { useState } from 'react'
import { STEPS } from './content'
import { SectionHeading } from './ui'

const W = 150
const H = 75
const DEPTH = 14
const CX = 190
const BASE_Y = 70
const GAP = 92

function Layer({ index, active, label }: { index: number; active: boolean; label: string }) {
  const cy = BASE_Y + index * GAP
  const top = `${CX},${cy - H} ${CX + W},${cy} ${CX},${cy + H} ${CX - W},${cy}`
  const left = `${CX - W},${cy} ${CX},${cy + H} ${CX},${cy + H + DEPTH} ${CX - W},${cy + DEPTH}`
  const right = `${CX},${cy + H} ${CX + W},${cy} ${CX + W},${cy + DEPTH} ${CX},${cy + H + DEPTH}`
  const stroke = active ? '#efe6d6' : 'rgba(255,255,255,0.25)'
  return (
    <g style={{ transition: 'opacity 300ms' }} opacity={active ? 1 : 0.7}>
      <polygon points={left} fill="#0d0d0d" stroke={stroke} strokeWidth="1" />
      <polygon points={right} fill="#111" stroke={stroke} strokeWidth="1" />
      <polygon points={top} fill={active ? '#1a1815' : '#0a0a0a'} stroke={stroke} strokeWidth="1" />
      {/* inner detail lines */}
      <polyline
        points={`${CX - 70},${cy + 4} ${CX},${cy - 30} ${CX + 70},${cy + 4}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <line x1={CX + W} y1={cy} x2={CX + W + 34} y2={cy} stroke={stroke} strokeWidth="1" />
      <circle cx={CX + W + 34} cy={cy} r={active ? 4 : 3} fill={active ? '#ff4d6d' : 'rgba(255,255,255,0.35)'} />
      <text
        x={CX + W + 46}
        y={cy + 4}
        fill={active ? '#ffffff' : 'rgba(255,255,255,0.5)'}
        fontSize="11"
        letterSpacing="0.8"
        fontFamily='"JetBrains Mono", monospace'
      >
        {label}
      </text>
    </g>
  )
}

export function HowItWorks() {
  const [active, setActive] = useState(0)

  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="How it works"
          title="From intent to settlement in four steps"
          intro="Every payment passes through the same pipeline, so the rules you write once apply everywhere."
        />

        <div className="mt-14 grid overflow-hidden rounded-3xl border border-white/10 lg:grid-cols-2">
          <ol className="flex flex-col divide-y divide-white/10">
            {STEPS.map((step, i) => {
              const isActive = i === active
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={isActive}
                    className="flex w-full gap-5 px-6 py-6 text-left sm:px-8"
                  >
                    <span
                      className={`mt-1.5 size-2 shrink-0 rounded-full ${isActive ? 'bg-signal' : 'bg-white/20'}`}
                    />
                    <span className="flex flex-col">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.1em] ${isActive ? 'text-white' : 'text-white/40'}`}
                      >
                        0{i + 1} {step.layer}
                      </span>
                      <span
                        className={`mt-2 font-display text-3xl tracking-[-0.02em] transition-colors ${isActive ? 'text-white' : 'text-white/35'}`}
                      >
                        {step.title}
                      </span>
                      {isActive ? (
                        <span className="mt-3 max-w-[48ch] text-pretty text-sm leading-relaxed text-white/60">
                          {step.body}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="dotgrid border-t border-white/10 lg:border-l lg:border-t-0">
            <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Layered diagram of the payment pipeline">
              {STEPS.map((step, i) => (
                <Layer key={step.id} index={i} active={i === active} label={step.layer} />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
