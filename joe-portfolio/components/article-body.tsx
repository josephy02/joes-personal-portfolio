import Image from "next/image"
import Link from "next/link"
import type { Article, Figure } from "@/lib/articles"

function FlowFigure({ rows }: { rows: { label: string; steps: string[] }[] }) {
  return (
    <div className="space-y-6 rounded-[3px] border border-line bg-surface p-5 md:p-8">
      {rows.map((row) => (
        <div key={row.label} className="space-y-3">
          <p className="text-sm text-faint">{row.label}</p>
          <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
            {row.steps.map((step, i) => (
              <li key={step} className="flex flex-col gap-2 md:flex-1 md:flex-row md:items-center">
                {i > 0 && (
                  <span className="pl-3 text-faint md:pl-0" aria-hidden>
                    <span className="md:hidden">↓</span>
                    <span className="hidden md:inline">→</span>
                  </span>
                )}
                <span className="flex flex-1 items-center rounded-[3px] bg-soft px-3 py-2.5 text-sm leading-snug md:h-full">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

const shades = ["bg-accent-ink/40", "bg-accent-ink/65", "bg-accent-ink"]

function StackFigure({ unit, segments, limit }: Extract<Figure, { type: "stack" }>) {
  const total = segments.reduce((sum, s) => sum + s.value, 0)
  const scale = Math.max(total, limit.value)
  const limitAt = `${(limit.value / scale) * 100}%`

  return (
    <div className="rounded-[3px] border border-line bg-surface p-5 md:p-8">
      <div className="relative pt-8">
        <div className="flex h-14 gap-0.5 overflow-hidden rounded-[3px]">
          {segments.map((s, i) => (
            <div key={s.label} className={shades[i % shades.length]} style={{ width: `${(s.value / scale) * 100}%` }} />
          ))}
        </div>
        <div className="absolute inset-y-0 border-l-2 border-dashed border-ink" style={{ left: limitAt }} aria-hidden />
        <p className="absolute top-0 pr-2 text-sm" style={{ right: `calc(100% - ${limitAt})` }}>
          {limit.label}: {limit.value} {unit}
        </p>
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {segments.map((s, i) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-[2px] ${shades[i % shades.length]}`} aria-hidden />
            <span className="text-dim">
              {s.label} {s.value} {unit}
            </span>
          </li>
        ))}
        <li>
          Total {total} {unit}
        </li>
      </ul>
    </div>
  )
}

function ArticleFigure({ figure }: { figure: Figure }) {
  return (
    <figure className="!my-10">
      {figure.type === "flow" && <FlowFigure rows={figure.rows} />}
      {figure.type === "stack" && <StackFigure {...figure} />}
      {figure.type === "image" && (
        <Image
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          className="h-auto w-full rounded-[3px] border border-line"
        />
      )}
      <figcaption className="mt-3 text-sm text-dim">{figure.caption}</figcaption>
    </figure>
  )
}

export function ArticleBody({ article }: { article: Article }) {
  return (
    <div className="mx-auto max-w-[720px]">
      {article.sections.map((section) => (
        <section key={section.heading} className="mt-16 first:mt-0">
          <h2 className="text-balance font-serif text-[1.9rem] leading-[1.15] md:text-[2.25rem]">{section.heading}</h2>
          <div className="mt-5 space-y-5 text-lg leading-relaxed text-dim">
            {section.body.map((block, i) =>
              typeof block === "string" ? <p key={i}>{block}</p> : <ArticleFigure key={i} figure={block} />,
            )}
          </div>
        </section>
      ))}

      {article.links && (
        <section className="mt-16 border-t border-line pt-6">
          <h2 className="text-sm text-faint">Links and sources</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {article.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent-ink">
                  {l.label} ↗
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
