import Link from "next/link"
import type { ReactNode } from "react"

// The links around an article. Each article brings its own layout.
export function ArticlePage({
  back,
  next,
  children,
}: {
  back: { href: string; label: string }
  next: { href: string; label: string }
  children: ReactNode
}) {
  return (
    <article className="mx-auto w-full max-w-site px-5 pb-24 pt-10 md:px-8 md:pb-32 md:pt-16">
      <Link href={back.href} className="mb-10 inline-block text-sm text-faint transition-colors hover:text-ink">
        ← {back.label}
      </Link>

      {children}

      <Link href={next.href} className="group mt-24 flex items-baseline justify-between border-t border-line pt-6 text-sm">
        <span className="text-faint">Next</span>
        <span className="transition-colors group-hover:text-accent-ink">{next.label} →</span>
      </Link>
    </article>
  )
}
