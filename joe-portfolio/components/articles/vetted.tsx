import Image from "next/image"
import { Bars, Ext, Figure, Lead, Prose, Section } from "./parts"

const total = 56.1
const steps = [
  { label: "Identity check", start: 0, seconds: 28.5 },
  { label: "Web research", start: 0, seconds: 7.0 },
  { label: "Writing the memo", start: 28.5, seconds: 27.6 },
].map((s) => ({
  label: s.label,
  start: (s.start / total) * 100,
  width: (s.seconds / total) * 100,
  value: `${s.seconds.toFixed(1)}s`,
}))

export function VettedArticle() {
  return (
    <>
      <Prose>
        <Lead>
          Before a business pays a new supplier, someone should confirm the company exists, isn&apos;t under sanctions, and isn&apos;t in
          serious trouble. That usually means a lot of open tabs and a judgment call that&apos;s hard to retrace later.
        </Lead>
        <p>Vetted does the gathering in about a minute, and shows where every finding came from.</p>
      </Prose>

      <Section title="A real screening">
        <Prose>
          <p>
            This is a saved result for CDK Global, which makes software for car dealerships. I chose it because it has a long public record:
            a ransomware attack in 2024, and years of antitrust litigation.
          </p>
          <p>
            The memo ends in one of three recommendations. This one is to escalate, meaning a person should look before going ahead. The
            numbers in brackets link to the reporting behind each statement.
          </p>
        </Prose>
        <Figure wide caption="Screening saved September 23, 2026. It summarizes news reports and isn't a judgment of the company.">
          <Image
            src="/images/vetted-memo.png"
            alt="Vetted's memo on CDK Global, recommending escalation for review, with numbered citations"
            width={1500}
            height={960}
            className="h-auto w-full rounded-[3px] border border-line"
          />
        </Figure>
      </Section>

      <Section title="Where the minute goes">
        <Prose>
          <p>
            Two lookups run at the same time. <Ext href="https://baselayer.com/">Baselayer</Ext> verifies businesses for banks and lenders,
            and supplies the registration, officers and a sanctions check. <Ext href="https://exa.ai/">Exa</Ext> is a search engine built
            for AI, and finds what others have written about the company over the last three years. This screening used 30 sources, 20 of
            them independent.
          </p>
        </Prose>
        <Figure caption="How long each step of this screening took, and when it ran.">
          <Bars items={steps} color="#5B59E0" />
        </Figure>
        <Prose>
          <p>
            Only then does a language model get involved. Claude receives those sources and nothing else, and writes the memo. I could have
            given it a search tool and let it explore, but then it could rely on pages nobody else had seen. Afterwards, ordinary code
            checks each finding and drops any that doesn&apos;t match a retrieved source.
          </p>
        </Prose>
      </Section>

      <Section title="Who is talking?">
        <Prose>
          <p>
            Search results mix journalism with press releases, and a paid announcement can look like news. Vetted labels each source by who
            controls it. A company&apos;s own pages show what it claims. They never count as proof.
          </p>
        </Prose>
        <Figure
          wide
          caption="Each claim the company makes about itself, checked against the registry and against sources it doesn't control."
        >
          <Image
            src="/images/vetted-claims.png"
            alt="A table comparing what CDK Global says about itself with registry records and independent sources"
            width={1500}
            height={1250}
            className="h-auto w-full rounded-[3px] border border-line"
          />
        </Figure>
        <Prose>
          <p>
            The CEO row shows why a person still matters. The company&apos;s site names one CEO, while the registry and two other sites
            disagree. That could be a warning sign, or just records that haven&apos;t caught up with a new appointment. The tool can spot
            the mismatch, but it can&apos;t tell you which it is.
          </p>
        </Prose>
      </Section>

      <Section title="When there's nothing to find">
        <Prose>
          <p>
            A two-year-old startup may have almost no coverage. It would be easy to report that as “no issues found,” which sounds like a
            pass. Vetted calls it a limited record instead. It also doesn&apos;t treat a company as risky just for being new.
          </p>
        </Prose>
      </Section>

      <Section title="What's missing">
        <Prose>
          <p>
            It covers US companies only. Saved results and monitoring live in memory, so they reset when the server restarts, and it would
            need a real database before a team could depend on it. It&apos;s a research aid, and the decision stays with a person.
          </p>
        </Prose>
      </Section>
    </>
  )
}
