import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ComponentType } from "react"

import { HardPerfArticle } from "@/components/articles/hardperf"
import { SKHynixArticle } from "@/components/articles/sk-hynix"
import { StartupArticle } from "@/components/articles/stealth-startup"
import { TMobileArticle } from "@/components/articles/t-mobile"
import { UWArticle } from "@/components/articles/university-of-washington"
import { VettedArticle } from "@/components/articles/vetted"
import { articles } from "@/lib/articles"
import { experiences, findWork, projects } from "@/lib/content"

type Params = Promise<{ slug: string }>

// Each piece has its own layout. This page only adds the links around it.
const bodies: Record<string, ComponentType> = {
  "t-mobile": TMobileArticle,
  "sk-hynix": SKHynixArticle,
  "stealth-startup": StartupArticle,
  "university-of-washington": UWArticle,
  vetted: VettedArticle,
  hardperf: HardPerfArticle,
}

export function generateStaticParams() {
  return [...experiences, ...projects].map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const work = findWork(slug)
  if (!work) return {}
  const name = work.kind === "experience" ? work.item.company : work.item.name
  return { title: `${name} — Joseph Yared`, description: articles[slug]?.dek }
}

export default async function WorkDetailPage({ params }: { params: Params }) {
  const { slug } = await params
  const work = findWork(slug)
  const Body = bodies[slug]
  if (!work || !Body) notFound()

  const isExperience = work.kind === "experience"
  const back = isExperience ? { href: "/", label: "Work" } : { href: "/projects", label: "Projects" }
  const all = isExperience ? experiences : projects
  const next = all[(all.findIndex((w) => w.slug === slug) + 1) % all.length]
  const nextName = "company" in next ? next.company : next.name

  return (
    <article className="mx-auto w-full max-w-site px-5 pb-24 pt-10 md:px-8 md:pb-32 md:pt-16">
      <Link href={back.href} className="mb-10 inline-block text-sm text-faint transition-colors hover:text-ink">
        ← {back.label}
      </Link>

      <Body />

      {next.slug !== slug && (
        <Link href={`/work/${next.slug}`} className="group mt-24 flex items-baseline justify-between border-t border-line pt-6 text-sm">
          <span className="text-faint">Next</span>
          <span className="transition-colors group-hover:text-accent-ink">{nextName} →</span>
        </Link>
      )}
    </article>
  )
}
