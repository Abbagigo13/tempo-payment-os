import { ArrowUpRight } from 'lucide-react'
import { DOCS } from './content'
import { SectionHeading } from './ui'

export function Docs() {
  return (
    <section id="docs" className="scroll-mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Documentation overview"
          title="Read the docs, then read the code"
          intro="Five short guides cover setup, the policy engine, the Tempo integration, the on-chain vault, and a demo walkthrough."
        />
        <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {DOCS.map((d, i) => (
            <li key={d.title}>
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid min-h-24 items-center gap-2 px-1 py-5 transition-colors hover:bg-white/[0.03] sm:grid-cols-[64px_1fr_1.4fr_32px] sm:gap-6 sm:px-4"
              >
                <span className="font-mono text-[11px] tracking-[0.1em] text-white/35">0{i + 1}</span>
                <span className="font-display text-3xl tracking-[-0.02em] text-white">{d.title}</span>
                <span className="max-w-[52ch] text-pretty text-sm leading-relaxed text-white/55">{d.body}</span>
                <ArrowUpRight
                  size={18}
                  className="hidden text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:block"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
