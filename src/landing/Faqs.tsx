import { useState } from 'react'
import { Plus } from 'lucide-react'
import { FAQS } from './content'
import { SectionHeading } from './ui'

export function Faqs() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faqs" className="scroll-mt-16 border-t border-white/10">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="FAQs" title="Questions, answered" intro="Short answers about scope, safety, and what is real today." />
        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-lg text-white"
                  >
                    <span className="text-balance">{f.q}</span>
                    <Plus
                      size={18}
                      className={`shrink-0 text-white/50 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </button>
                </h3>
                {isOpen ? (
                  <p id={`faq-${i}`} className="max-w-[60ch] text-pretty pb-6 text-sm leading-relaxed text-white/60">
                    {f.a}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
