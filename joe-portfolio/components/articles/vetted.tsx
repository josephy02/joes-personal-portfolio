import Image from "next/image"
import Link from "next/link"
import { LogoTile } from "@/components/logo-tile"
import { Caption, Ext, H2, Prose } from "./parts"

const steps = [
  { label: "Identity check", start: 0, seconds: 28.5, color: "#0E2A55" },
  { label: "Web research", start: 0, seconds: 7.0, color: "#1A1AFF" },
  { label: "Writing the memo", start: 28.5, seconds: 27.6, color: "#8a8780" },
]
const total = 56.1

export function VettedArticle() {
  return (
    <div>
      <header className="grid gap-10 border-b border-line pb-12 md:grid-cols-2">
        <div>
          <p className="text-sm text-dim">Vetted · 2026</p>
          <h1 className="mt-4 text-balance font-serif text-[2.6rem] leading-[1.06] md:text-[3.5rem]">Is this vendor real, and who says so?</h1>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link href="https://vetted-gold-pi.vercel.app/?demo=cached" target="_blank" rel="noreferrer" className="rounded-full bg-ink px-4 py-2 text-paper hover:bg-ink/85">
              Try the demo ↗
            </Link>
            <Link href="https://github.com/josephy02/vetted" target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 hover:border-faint">
              Source code ↗
            </Link>
          </div>
        </div>
        <div>
          <LogoTile slug="vetted" name="Vetted" className="aspect-[5/2]" />
          <Prose className="mt-8">
          <p>
            Before a business pays a new supplier, someone should confirm the company exists, isn&apos;t under sanctions, and isn&apos;t in
            serious trouble. That usually means a lot of open tabs and a judgment call that&apos;s hard to retrace later.
          </p>
          <p>Vetted does the gathering in about a minute, and shows where every finding came from.</p>
          </Prose>
        </div>
      </header>

      <section className="mt-16 grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
        <div>
          <H2>A real screening</H2>
          <Prose className="mt-5 !text-base">
            <p>
              This is a saved result for CDK Global, which makes software for car dealerships. I chose it because it has a long public
              record: a ransomware attack in 2024, and years of antitrust litigation.
            </p>
            <p>
              The memo ends in one of three recommendations. This one is to escalate, meaning a person should look before going ahead. The
              numbers in brackets link to the reporting behind each statement.
            </p>
          </Prose>
        </div>
        <figure>
          <Image src="/images/vetted-memo.png" alt="Vetted's memo on CDK Global, recommending escalation for review, with numbered citations" width={1500} height={960} className="h-auto w-full rounded-[3px] border border-line" />
          <Caption>Screening saved September 23, 2026. It summarizes news reports and isn&apos;t a judgment of the company.</Caption>
        </figure>
      </section>

      <section className="mt-20 max-w-[860px]">
        <H2>Where the minute goes</H2>
        <div className="mt-8 space-y-3">
          {steps.map((s) => (
            <div key={s.label} className="grid gap-1 text-sm sm:grid-cols-[150px_1fr] sm:items-center sm:gap-4">
              <span className="text-dim">{s.label}</span>
              <div className="relative h-8 bg-soft">
                <div className="absolute inset-y-0" style={{ left: `${(s.start / total) * 100}%`, width: `${(s.seconds / total) * 100}%`, background: s.color }} />
                <span
                  className="absolute inset-y-0 flex items-center px-2 font-mono text-xs"
                  style={s.seconds > 20 ? { left: `${(s.start / total) * 100}%`, color: "#fff" } : { left: `${((s.start + s.seconds) / total) * 100}%` }}
                >
                  {s.seconds.toFixed(1)}s
                </span>
              </div>
            </div>
          ))}
        </div>
        <Prose className="mt-8 max-w-[720px]">
          <p>
            Two lookups run at the same time. <Ext href="https://baselayer.com/">Baselayer</Ext> verifies businesses for banks and lenders,
            and supplies the registration, officers and a sanctions check. <Ext href="https://exa.ai/">Exa</Ext> is a search engine built for
            AI, and finds what others have written about the company over the last three years. This screening used 30 sources, 20 of them
            independent.
          </p>
          <p>
            Only then does a language model get involved. Claude receives those sources and nothing else, and writes the memo. I could have
            given it a search tool and let it explore, but then it could rely on pages nobody else had seen. Afterwards, ordinary code
            checks each finding and drops any that doesn&apos;t match a retrieved source.
          </p>
        </Prose>
      </section>

      <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-16">
        <figure className="lg:order-first">
          <Image src="/images/vetted-claims.png" alt="A table comparing what CDK Global says about itself with registry records and independent sources" width={1500} height={1250} className="h-auto w-full rounded-[3px] border border-line" />
          <Caption>Each claim the company makes about itself, checked against the registry and against sources it doesn&apos;t control.</Caption>
        </figure>
        <div className="order-first lg:order-last">
          <H2>Who is talking?</H2>
          <Prose className="mt-5 !text-base">
            <p>
              Search results mix journalism with press releases, and a paid announcement can look like news. Vetted labels each source by
              who controls it. A company&apos;s own pages show what it claims. They never count as proof.
            </p>
            <p>
              The CEO row shows why a person still matters. The company&apos;s site names one CEO, while the registry and two other sites
              disagree. That could be a warning sign, or just records that haven&apos;t caught up with a new appointment. The tool can spot the
              mismatch, but it can&apos;t tell you which it is.
            </p>
          </Prose>
        </div>
      </section>

      <section className="mt-20 grid gap-10 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
        <div>
          <H2>When there&apos;s nothing to find</H2>
          <Prose className="mt-5">
            <p>
              A two-year-old startup may have almost no coverage. It would be easy to report that as “no issues found,” which sounds like a
              pass. Vetted calls it a limited record instead. It also doesn&apos;t treat a company as risky just for being new.
            </p>
          </Prose>
        </div>
        <div>
          <H2>What&apos;s missing</H2>
          <Prose className="mt-5">
            <p>
              It covers US companies only. Saved results and monitoring live in memory, so they reset when the server restarts, and it would
              need a real database before a team could depend on it. It&apos;s a research aid, and the decision stays with a person.
            </p>
          </Prose>
        </div>
      </section>
    </div>
  )
}
