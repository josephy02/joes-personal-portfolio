import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { ComponentType } from "react"

import { ArticlePage } from "@/components/article-page"
import { SKHynixArticle } from "@/components/articles/sk-hynix"
import { StartupArticle } from "@/components/articles/stealth-startup"
import { TMobileArticle } from "@/components/articles/t-mobile"
import { UWArticle } from "@/components/articles/university-of-washington"
import { articles } from "@/lib/articles"
import { experiences } from "@/lib/content"

type Params = Promise<{ slug: string }>

const bodies: Record<string, ComponentType> = {
  "t-mobile": TMobileArticle,
  "sk-hynix": SKHynixArticle,
  "stealth-startup": StartupArticle,
  "university-of-washington": UWArticle,
}

export function generateStaticParams() {
  return experiences.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const item = experiences.find((x) => x.slug === slug)
  if (!item) return {}
  return { title: `${item.company} — Joseph Yared`, description: articles[slug]?.dek }
}

export default async function WorkDetailPage({ params }: { params: Params }) {
  const { slug } = await params
  const index = experiences.findIndex((x) => x.slug === slug)
  const Body = bodies[slug]
  if (index === -1 || !Body) notFound()

  const item = experiences[index]
  const next = experiences[(index + 1) % experiences.length]

  return (
    <ArticlePage
      slug={slug}
      name={item.company}
      details={[item.title, item.location, item.period]}
      title={articles[slug].headline}
      back={{ href: "/", label: "Work" }}
      next={{ href: `/work/${next.slug}`, label: next.company }}
    >
      <Body />
    </ArticlePage>
  )
}
