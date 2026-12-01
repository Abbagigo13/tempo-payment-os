import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream'

const isInternal = (href: string) => href.startsWith('/')

export function PrimaryButton({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const className = `${base} bg-cream text-ink hover:bg-white`
  const icon = external ? <ArrowUpRight size={14} /> : <ArrowRight size={14} />
  if (isInternal(href)) {
    return (
      <Link to={href} className={className}>
        {children}
        {icon}
      </Link>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {icon}
    </a>
  )
}

export function GhostButton({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const className = `${base} border border-white/20 text-white/90 hover:border-white/50 hover:bg-white/5`
  if (isInternal(href)) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
    >
      {children}
    </a>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/45">{children}</p>
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-balance font-display text-4xl leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 max-w-[60ch] text-pretty text-base leading-relaxed text-white/60">{intro}</p> : null}
    </div>
  )
}
