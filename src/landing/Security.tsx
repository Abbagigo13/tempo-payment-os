import { KeyRound, FlaskConical, ShieldAlert } from 'lucide-react'
import { SectionHeading } from './ui'

const POINTS = [
  {
    icon: KeyRound,
    title: 'No keys in the app',
    body: 'Every transaction is signed by your own browser wallet. The app never asks for or stores a private key or seed phrase.',
  },
  {
    icon: FlaskConical,
    title: 'Testnet only',
    body: 'Live features run on the Tempo Moderato testnet with test assets. Simulated payments are labeled and move no funds.',
  },
  {
    icon: ShieldAlert,
    title: 'Honest about limits',
    body: 'Browser rules are a convenience layer, and the policy vault is unaudited. Production use needs authentication, custody design, and an independent review.',
  },
]

export function Security() {
  return (
    <section id="security" className="scroll-mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Security and trust"
          title="An experiment, and clear about it"
          intro="Payment OS is an experimental developer project. Here is what it does and does not promise."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
              <Icon size={20} className="text-cream" />
              <h3 className="mt-6 font-display text-2xl tracking-[-0.02em] text-white">{title}</h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-white/60">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
