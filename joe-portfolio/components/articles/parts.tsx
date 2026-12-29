import Link from "next/link"
import type { ReactNode } from "react"

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-balance font-serif text-[1.9rem] leading-[1.15] text-ink md:text-[2.25rem]">{children}</h2>
}

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`space-y-5 text-lg leading-relaxed text-dim ${className}`}>{children}</div>
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
      {children}
    </Link>
  )
}

export function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-3 text-sm leading-relaxed text-dim">{children}</figcaption>
}
