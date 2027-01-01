import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { ComponentType } from "react"

import { ArticlePage } from "@/components/article-page"
import { HardPerfArticle } from "@/components/articles/hardperf"
import { VettedArticle } from "@/components/articles/vetted"
import { articles } from "@/lib/articles"
import { projects } from "@/lib/content"

type Params = Promise<{ slug: string }>

const bodies: Record<string, ComponentType> = {
  vetted: VettedArticle,
  hardperf: HardPerfArticle,
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const item = projects.find((x) => x.slug === slug)
  if (!item) return {}
  return { title: `${item.name} — Joseph Yared`, description: articles[slug]?.dek }
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { slug } = await params
  const index = projects.findIndex((x) => x.slug === slug)
  const Body = bodies[slug]
  if (index === -1 || !Body) notFound()

  const item = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <ArticlePage
      slug={slug}
      name={item.name}
      details={[item.tags.join(", "), item.status]}
      title={articles[slug].headline}
      links={item.links}
      back={{ href: "/projects", label: "Projects" }}
      next={{ href: `/projects/${next.slug}`, label: next.name }}
    >
      <Body />
    </ArticlePage>
  )
}
