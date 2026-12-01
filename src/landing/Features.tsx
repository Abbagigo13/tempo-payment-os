import { FEATURES } from './content'
import { SectionHeading } from './ui'

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Features"
          title="Everything a payment workflow needs, in one place"
          intro="Rules, approvals, execution, and visibility, without rebuilding them for every product."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="flex min-h-56 flex-col bg-ink p-7 transition-colors hover:bg-white/[0.03]">
              <span className="w-fit rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                {f.tag}
              </span>
              <h3 className="mt-6 font-display text-3xl tracking-[-0.02em] text-white">{f.title}</h3>
              <p className="mt-3 max-w-[40ch] text-pretty text-sm leading-relaxed text-white/60">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
