import { DASHBOARD_PATH, REPO_URL } from './content'
import { GhostButton, PrimaryButton } from './ui'
import { GlyphBand } from './GlyphBand'

const BUILT_ON = ['Tempo Moderato', 'TIP-20 tokens', 'viem', 'EIP-6963 wallets', 'Solidity vault', 'Vitest']

export function Hero() {
  return (
    <section id="top">
      <div className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-5 pb-14 pt-24 sm:px-8 sm:pb-16">
        <h1 className="max-w-4xl text-balance font-display text-6xl leading-[0.98] tracking-[-0.035em] text-white sm:text-7xl lg:text-[104px]">
          Payments with
          <br />
          rules built in
        </h1>
        <p className="mt-7 max-w-[52ch] text-pretty text-lg leading-relaxed text-white">
          A programmable control plane for stablecoin workflows on Tempo. Define spending rules once, route approvals,
          and track every payment.{' '}
          <span className="text-white/45">Open source, free to run locally, and live on the Tempo testnet.</span>
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <PrimaryButton href={DASHBOARD_PATH}>
              Try the demo
            </PrimaryButton>
            <GhostButton href={REPO_URL} external>
              View on GitHub
            </GhostButton>
          </div>
          <a
            href="#how-it-works"
            className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white/70 hover:text-white"
          >
            <span className="size-1.5 rounded-full bg-signal" />
            See how it works
          </a>
        </div>
      </div>

      <GlyphBand />

      <div className="mx-auto grid max-w-7xl grid-cols-2 border-white/10 sm:grid-cols-3 lg:grid-cols-6">
        {BUILT_ON.map((item) => (
          <div
            key={item}
            className="flex h-20 items-center justify-center border-b border-r border-dashed border-white/10 px-3 text-center font-mono text-xs uppercase tracking-[0.08em] text-white/60 last:border-r-0"
          >
            {item}
          </div>
        ))}
      </div>
      <p className="mx-auto max-w-7xl px-5 pt-4 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-white/35 sm:px-8">
        Built on open tooling
      </p>
    </section>
  )
}
