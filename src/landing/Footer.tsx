import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { DASHBOARD_PATH, FOOTER_COLUMNS, REPO_URL } from './content'
import { Logo } from './Nav'
import { GhostButton, PrimaryButton } from './ui'

export function CtaBand() {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="max-w-3xl text-balance font-display text-5xl leading-[1] tracking-[-0.03em] text-white sm:text-7xl">
          Put your payment rules to work
        </h2>
        <div className="flex flex-wrap gap-3">
          <PrimaryButton href={DASHBOARD_PATH}>
            Try the demo
          </PrimaryButton>
          <GhostButton href={REPO_URL} external>
            Star on GitHub
          </GhostButton>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const link =
    'inline-flex min-h-9 items-center gap-1 text-sm text-white/60 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream'

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-5 text-pretty text-sm leading-relaxed text-white/50">
              A programmable payment control plane for stablecoin workflows on Tempo.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/40">{col.heading}</p>
                <ul className="mt-4 flex flex-col">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith('/') ? (
                        <Link to={l.href} className={link}>
                          {l.label}
                        </Link>
                      ) : (
                      <a
                        href={l.href}
                        {...('external' in l && l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className={link}
                      >
                        {l.label}
                        {'external' in l && l.external ? <ArrowUpRight size={12} className="text-white/35" /> : null}
                      </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-white/35 sm:flex-row sm:justify-between">
          <span>Experimental prototype. Testnet only. Not audited.</span>
          <a href="#top" className="hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
