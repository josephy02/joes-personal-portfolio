import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArticleBody } from "@/components/article-body"
import { PlaceholderArt } from "@/components/placeholder-art"
import { articles } from "@/lib/articles"
import { experiences, findWork, projects } from "@/lib/content"

type Params = Promise<{ slug: string }>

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

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-faint">{label}</dt>
      <dd className="mt-1 text-dim">{value}</dd>
    </div>
  )
}

export default async function WorkDetailPage({ params }: { params: Params }) {
  const { slug } = await params
  const work = findWork(slug)
  const article = articles[slug]
  if (!work || !article) notFound()

  const isExperience = work.kind === "experience"
  const name = isExperience ? work.item.company : work.item.name
  const back = isExperience ? { href: "/", label: "Work" } : { href: "/projects", label: "Projects" }
  const all = isExperience ? experiences : projects
  const next = all[(all.findIndex((w) => w.slug === slug) + 1) % all.length]
  const nextName = "company" in next ? next.company : next.name

  return (
    <article className="mx-auto w-full max-w-site px-5 pb-24 pt-10 md:px-8 md:pb-32 md:pt-16">
      <Link href={back.href} className="text-sm text-faint transition-colors hover:text-ink">
        ← {back.label}
      </Link>

      <header className="mt-8">
        <p className="text-sm text-dim">{name}</p>
        <h1 className="mt-3 max-w-[820px] text-balance font-serif text-[2.6rem] leading-[1.08] md:text-[3.5rem]">
          {article.headline}
        </h1>
        <p className="mt-6 max-w-[720px] text-lg leading-relaxed text-dim">{article.dek}</p>
        <dl className="mt-10 grid max-w-[960px] grid-cols-2 gap-5 text-sm sm:grid-cols-4">
          {isExperience ? (
            <>
              <Meta label="Role" value={work.item.title} />
              <Meta label="Period" value={work.item.period} />
              <Meta label="Location" value={work.item.location} />
              <Meta label="Tools" value={work.item.skills.join(", ")} />
            </>
          ) : (
            <>
              <Meta label="Year" value={work.item.status} />
              <Meta label="Tools" value={work.item.tags.join(", ")} />
            </>
          )}
        </dl>
      </header>

      <PlaceholderArt label={name} background={work.item.art} className="mb-16 mt-12 aspect-[4/3] sm:aspect-[2/1] md:mb-20" />

      <ArticleBody article={article} />

      {next.slug !== slug && (
        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-baseline justify-between border-t border-line pt-6 text-sm"
        >
          <span className="text-faint">Next</span>
          <span className="transition-colors group-hover:text-accent-ink">{nextName} →</span>
        </Link>
      )}
    </article>
  )
}
