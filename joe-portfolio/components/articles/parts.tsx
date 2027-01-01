import Link from "next/link"
import type { ReactNode } from "react"

// Every article is built from these pieces, so they all share one format.

const wideClass = "lg:-mx-24"

export function Lead({ children }: { children: ReactNode }) {
  return <p className="text-xl leading-relaxed text-ink">{children}</p>
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="space-y-5 text-lg leading-relaxed text-dim">{children}</div>
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-5 text-balance font-serif text-[1.9rem] leading-[1.15] text-ink md:text-[2.25rem]">{title}</h2>
      {children}
    </section>
  )
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http")
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
    >
      {children}
    </Link>
  )
}

export function Figure({ children, caption, wide }: { children: ReactNode; caption?: ReactNode; wide?: boolean }) {
  return (
    <figure className={`my-10 ${wide ? wideClass : ""}`}>
      {children}
      {caption && <figcaption className="mt-4 text-sm leading-relaxed text-dim">{caption}</figcaption>}
    </figure>
  )
}

export function Rows({ items, numbered }: { items: [ReactNode, ReactNode][]; numbered?: boolean }) {
  return (
    <ol className="my-10 border-b border-line">
      {items.map(([title, text], i) => (
        <li
          key={i}
          className={`grid gap-x-3 border-t border-line py-5 ${
            numbered ? "grid-cols-[2rem_1fr] sm:grid-cols-[2rem_180px_1fr]" : "sm:grid-cols-[212px_1fr]"
          }`}
        >
          {numbered && <span className="text-faint">{i + 1}</span>}
          <span className="text-ink">{title}</span>
          <span className={`mt-1 text-dim sm:mt-0 ${numbered ? "col-start-2 sm:col-start-3" : ""}`}>{text}</span>
        </li>
      ))}
    </ol>
  )
}

export function Table({ head, rows, minWidth }: { head: string[]; rows: ReactNode[][]; minWidth?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left" style={{ minWidth }}>
        <thead className="text-sm text-faint">
          <tr className="border-b border-line">
            {head.map((h, i) => (
              <th key={i} className="pb-3 pr-5 align-bottom font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-b border-line align-top">
              {row.map((cell, i) => (
                <td key={i} className={`py-4 pr-5 ${i ? "text-dim" : "text-ink"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// `start` and `width` are percentages of the track.
export function Bars({ items, color }: { items: { label: string; start?: number; width: number; value: string }[]; color: string }) {
  return (
    <div className="space-y-4">
      {items.map((b) => (
        <div key={b.label}>
          <div className="flex justify-between">
            <span className="text-ink">{b.label}</span>
            <span className="text-dim">{b.value}</span>
          </div>
          <div className="mt-2 h-3 bg-soft">
            <div className="h-full" style={{ marginLeft: `${b.start ?? 0}%`, width: `${b.width}%`, background: color }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export function Sources({ children }: { children: ReactNode }) {
  return <p className="mt-16 border-t border-line pt-6 text-sm leading-loose text-dim">Sources and further reading: {children}</p>
}
