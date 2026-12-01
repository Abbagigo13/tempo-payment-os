import { REPO_URL } from './content'
import { GhostButton, SectionHeading } from './ui'

const SNIPPET = `import { evaluatePayment } from "./src/lib/policyEngine.js";

const decision = evaluatePayment(
  { recipient: "Acme Technologies", amount: 1500, memo: "invoice" },
  payments,   // payment history
  policies    // enabled policies
);

decision.result;    // allowed | approval | blocked
decision.reason;    // plain-English explanation
decision.evaluated; // per-policy outcome and detail`

export function Developers() {
  return (
    <section id="developers" className="scroll-mt-16 border-t border-white/10">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Developers"
            title="A policy engine you can call from anywhere"
            intro="The engine is a pure function: no React, no browser, no network. Pass in a request, history, and policies, and get back a decision with the reasons."
          />
          <div className="mt-8">
            <GhostButton href={`${REPO_URL}/tree/main/examples`} external>
              Browse examples
            </GhostButton>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="ml-3 font-mono text-[11px] text-white/40">examples/evaluate-policy.mjs</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-white/80">
            <code>{SNIPPET}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}
