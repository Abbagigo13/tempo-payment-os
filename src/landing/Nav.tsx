import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { DASHBOARD_PATH, NAV_LINKS, REPO_URL } from './content'
import { PrimaryButton } from './ui'

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-white" aria-label="Tempo Payment OS home">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="24" height="24" rx="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 8.5h12M13 8.5V19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="19" cy="19" r="1.8" fill="#ff4d6d" />
      </svg>
      <span className="font-display text-xl tracking-tight">Payment OS</span>
    </a>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const link =
    'font-mono text-[11px] uppercase tracking-[0.08em] text-white/70 transition-colors hover:text-white'

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={link}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
          <PrimaryButton href={DASHBOARD_PATH}>
            Launch demo
          </PrimaryButton>
        </div>
        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-ink px-5 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-white/5 font-mono text-xs uppercase tracking-[0.08em] text-white/80"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <PrimaryButton href={DASHBOARD_PATH}>
              Launch demo
            </PrimaryButton>
          </div>
        </div>
      ) : null}
    </header>
  )
}
