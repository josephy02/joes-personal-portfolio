import Link from "next/link"
import type { ReactNode } from "react"
import { LogoTile } from "@/components/logo-tile"

// The shared frame for every work and project article: details, title, cover, body, next link.
export function ArticlePage({
  slug,
  name,
  details,
  title,
  links = [],
  back,
  next,
  children,
}: {
  slug: string
  name: string
  details: string[]
  title: string
  links?: { href: string; label: string }[]
  back: { href: string; label: string }
  next: { href: string; label: string }
  children: ReactNode
}) {
  return (
    <article className="mx-auto w-full max-w-site px-5 pb-24 pt-10 md:px-8 md:pb-32 md:pt-16">
      <Link href={back.href} className="mb-10 inline-block text-sm text-faint transition-colors hover:text-ink">
        ← {back.label}
      </Link>

      <div className="mx-auto max-w-[720px]">
        <header>
          <p className="text-sm leading-relaxed text-dim">{[name, ...details].join(" · ")}</p>
          <h1 className="mt-5 text-balance font-serif text-[2.8rem] leading-[1.05] md:text-[4.25rem]">{title}</h1>
          {links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line px-4 py-2 transition-colors hover:border-faint"
                >
                  {l.label} ↗
                </Link>
              ))}
            </div>
          )}
        </header>
        <LogoTile slug={slug} name={name} className="mt-12 aspect-[2/1] lg:-mx-24 lg:aspect-[5/2]" />
        <div className="mt-12">{children}</div>
      </div>

      <Link href={next.href} className="group mt-24 flex items-baseline justify-between border-t border-line pt-6 text-sm">
        <span className="text-faint">Next</span>
        <span className="transition-colors group-hover:text-accent-ink">{next.label} →</span>
      </Link>
    </article>
  )
}
