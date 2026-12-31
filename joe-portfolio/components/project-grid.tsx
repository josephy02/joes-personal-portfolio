import Link from "next/link"
import { LogoTile } from "@/components/logo-tile"
import { projects } from "@/lib/content"

export function ProjectGrid() {
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
      {projects.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
          <LogoTile
            slug={p.slug}
            name={p.name}
            className="aspect-[4/3]"
          />
          <p className="mt-3 text-sm font-medium">{p.name}</p>
          <p className="mt-0.5 text-sm text-dim">{p.description}</p>
        </Link>
      ))}
    </div>
  )
}
