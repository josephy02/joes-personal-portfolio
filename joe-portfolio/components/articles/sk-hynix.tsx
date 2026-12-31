import Link from "next/link"
import type { ReactNode } from "react"
import { LogoTile } from "@/components/logo-tile"
import { Caption, Ext, Prose } from "./parts"

const contents = [
  ["problem", "The problem"],
  ["model", "What fills the memory"],
  ["training", "Training a 70B model"],
  ["split", "Splitting it across GPUs"],
  ["serving", "Serving a 13B model"],
  ["measure", "Theory and hardware"],
  ["status", "Where it stands"],
]

const growth = [
  { label: "Compute", value: 3.0 },
  { label: "Memory bandwidth", value: 1.6 },
  { label: "Connections between chips", value: 1.4 },
]

// The training scenario from the paper, in GB. Two bytes per value throughout.
const parts = [
  { key: "Weights", color: "#C8102E", before: 140, after: 140 },
  { key: "Gradients", color: "#E4572E", before: 140, after: 140 },
  { key: "Optimizer", color: "#F47725", before: 280, after: 140 },
  { key: "Activations", color: "#F9B27C", before: 350, after: 88 },
  { key: "Overhead", color: "#A79F94", before: 0, after: 45 },
]
const scenarios = [
  { label: "Starting point", field: "before", total: 910, gpus: 13 },
  { label: "After changes", field: "after", total: 553, gpus: 8 },
] as const

const strategies = [
  ["Data parallel", "The batch", "The whole model, and its share of the data", "Low: once per step"],
  ["Tensor parallel", "Every layer", "A slice of each layer", "High: at every layer"],
  ["Pipeline parallel", "The stack of layers", "A few complete layers", "Medium: between stages, with some waiting"],
  ["Fully sharded (FSDP)", "The batch, plus stored weights, gradients and optimizer", "One shard of each, borrowing the rest when needed", "High: weights are gathered layer by layer"],
]

// 2 (keys and values) x 40 layers x 40 heads x 128 dimensions x 2,048 tokens, at 2 bytes or 1 byte each.
const cachePerUser = (2 * 40 * 40 * 128 * 2048 * 2) / 1e9
const serving = [1, 16, 32].map((users) => ({
  users,
  full: 13 + users * cachePerUser,
  half: 13 + (users * cachePerUser) / 2,
}))

const access = [
  { label: "In order", value: 85, speed: "2.85 TB/s" },
  { label: "In regular jumps", value: 65, speed: "2.18 TB/s" },
  { label: "At random", value: 25, speed: "0.84 TB/s" },
]

function Section({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-6">
      <h2 className="text-xl font-medium">
        <span className="mr-3 font-mono text-sm text-faint">{n}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function Formula({ children }: { children: ReactNode }) {
  return <p className="my-6 border-l-2 border-[#F47725] pl-5 font-serif text-xl leading-relaxed text-ink md:text-2xl">{children}</p>
}

export function SKHynixArticle() {
  return (
    <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
      <aside className="text-sm lg:sticky lg:top-24 lg:self-start">
        <LogoTile slug="sk-hynix" name="SK hynix" className="mb-5 aspect-[2/1] max-w-[320px]" />
        <p className="text-ink">SK hynix</p>
        <p className="mt-1 text-dim">AI/ML Engineer (Contract)</p>
        <p className="text-dim">San Jose, CA</p>
        <p className="text-dim">May to Sept 2025</p>
        <nav aria-label="Contents" className="mt-8 hidden border-t border-line pt-4 lg:block">
          <ol className="space-y-2">
            {contents.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`} className="text-dim transition-colors hover:text-ink">
                  <span className="mr-3 font-mono text-xs text-faint">{i + 1}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <div className="min-w-0 max-w-[760px]">
        <h1 className="text-balance text-3xl font-medium leading-tight tracking-tight md:text-[2.6rem]">
          Predicting how much memory an AI model needs
        </h1>
        <p className="mt-5 text-dim">
          Based on “A Memory Analysis and Optimization Framework for Machine Learning Workloads,” an unpublished paper I worked on with
          colleagues.
        </p>
        <Prose className="mt-8">
          <p>
            SK hynix makes memory chips, including the high-bandwidth memory used in AI accelerators. Its stated direction is to be
            more than a parts supplier: it wants to help design the systems its memory goes into. To do that, you need to understand
            what AI models actually do with memory.
          </p>
          <p>
            That was the subject of my contract work, and of the paper. We described a framework, with one tool for training and one
            for serving, that estimates how much memory a model will need, shows what is using it, and suggests what to change.
          </p>
        </Prose>

        <div className="mt-14 space-y-14">
          <Section id="problem" n={1} title="The problem">
            <Prose>
              <p>
                Teams often find out whether a model fits by trying it. They pick a batch size, a sequence length and a number of GPUs,
                start the job, and wait to see if it runs out of memory. Then they lower a setting and try again, on hardware that costs
                money by the hour.
              </p>
              <p>
                It&apos;s a problem that keeps getting worse, because processors have improved much faster than the memory feeding them.
                This gap is known as the memory wall.
              </p>
            </Prose>
            <figure className="my-8">
              <div className="space-y-3">
                {growth.map((g) => (
                  <div key={g.label} className="grid grid-cols-[130px_1fr] items-center gap-4 text-sm sm:grid-cols-[200px_1fr]">
                    <span className="text-dim">{g.label}</span>
                    <span className="flex items-center gap-3">
                      <span className="h-5 bg-[#F47725]" style={{ width: `${(g.value / 3) * 80}%` }} />
                      <span className="font-mono">{g.value.toFixed(1)}x</span>
                    </span>
                  </div>
                ))}
              </div>
              <Caption>
                Average growth every two years over two decades of server hardware. Data from{" "}
                <Ext href="https://arxiv.org/abs/2403.14123">Gholami et al., 2024</Ext>.
              </Caption>
            </figure>
            <Prose>
              <p>
                The idea behind the paper is that memory use follows patterns. If you know the model, the settings and the hardware, most
                of the answer is arithmetic you can do before starting anything.
              </p>
            </Prose>
          </Section>

          <Section id="model" n={2} title="What fills the memory">
            <Prose>
              <p>Training and serving a model use memory differently, so we modeled them separately. Training has six parts:</p>
            </Prose>
            <Formula>weights + optimizer + gradients + activations + temporary buffers + overhead</Formula>
            <Prose>
              <p>
                The first three depend on the size of the model. Every weight has a gradient, which says how to adjust it, and the common
                Adam optimizer keeps two more values for each weight. So the model itself is only a fraction of what training needs.
              </p>
              <p>
                Activations are the intermediate results the model saves so it can learn from them. They grow with the batch size and the
                length of the input. In standard attention, every token is compared with every other token, so doubling the length
                takes four times the memory for those scores.
              </p>
              <p>Serving drops the gradients and the optimizer, but adds something new:</p>
            </Prose>
            <Formula>weights + activations + key-value cache + overhead</Formula>
            <Prose>
              <p>
                The cache holds what the model has already worked out about the conversation, so it doesn&apos;t have to start over for each
                new word. It grows with every token and every user, which makes it the part to watch.
              </p>
            </Prose>
          </Section>

          <Section id="training" n={3} title="Training a 70-billion-parameter model">
            <Prose>
              <p>
                The paper works through a team with a budget of 16 GPUs. Each NVIDIA H100 has 80 GB of memory, of which about 72 GB is
                usable. The starting setup needs 910 GB, or at least 13 GPUs. Three changes bring it down to 553 GB:
              </p>
            </Prose>
            <figure className="my-8">
              <div className="space-y-6">
                {scenarios.map((s) => (
                  <div key={s.field}>
                    <div className="flex justify-between text-sm">
                      <span>{s.label}</span>
                      <span className="text-dim">
                        <span className="font-mono text-ink">{s.total} GB</span>, at least {s.gpus} GPUs
                      </span>
                    </div>
                    <div className="mt-2 flex h-12 bg-soft">
                      {parts.map((p) =>
                        p[s.field] ? (
                          <div key={p.key} title={`${p.key}: ${p[s.field]} GB`} style={{ width: `${(p[s.field] / 910) * 100}%`, background: p.color }} />
                        ) : null,
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-faint">
                    <tr className="border-b border-line">
                      {["", "Before", "After"].map((h) => (
                        <th key={h} className="py-2 pr-4 font-normal">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {parts.map((p) => (
                      <tr key={p.key} className="border-b border-line">
                        <td className="py-2.5 pr-4">
                          <span className="mr-3 inline-block h-3 w-3 align-[-1px]" style={{ background: p.color }} />
                          {p.key}
                        </td>
                        <td className="pr-4 font-mono">{p.before ? `${p.before} GB` : "Not counted"}</td>
                        <td className="font-mono">{p.after} GB</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Caption>
                Calculated for a batch of 64 and inputs of 4,096 tokens, at two bytes per value. An optimizer kept at 32-bit precision would
                start at 560 GB.
              </Caption>
            </figure>
            <dl className="my-8 text-base">
              {[
                ["8-bit Adam", "Stores the optimizer's two extra values in one byte each. In this setup that halves the optimizer, from 280 GB to 140 GB."],
                ["Checkpointing", "Saves the activations of every fourth layer and works out the rest again when they're needed. That cuts activations by about 75%, for roughly 25% more computing."],
                ["Flash Attention", "Works through attention in small blocks and never stores the full grid of scores, so that memory stops growing with the square of the input length."],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[160px_1fr]">
                  <dt>{k}</dt>
                  <dd className="text-dim">{v}</dd>
                </div>
              ))}
            </dl>
            <Prose>
              <p>
                That&apos;s about 39% less memory without touching the size of the model. It also shows why a breakdown is more useful than a
                total. The weights and gradients didn&apos;t move at all. The savings came from the two parts people tend to forget.
              </p>
            </Prose>
          </Section>

          <Section id="split" n={4} title="Splitting it across GPUs">
            <Prose>
              <p>
                Even 553 GB has to be divided up. There are several ways to do that, and each one trades memory for communication between
                GPUs.
              </p>
            </Prose>
            <div className="my-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-faint">
                  <tr className="border-b border-line">
                    {["Approach", "What gets divided", "What each GPU holds", "Communication"].map((h) => (
                      <th key={h} className="py-2 pr-6 font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {strategies.map((row) => (
                    <tr key={row[0]} className="border-b border-line align-top">
                      {row.map((cell, i) => (
                        <td key={cell} className={`py-3 pr-6 ${i ? "text-dim" : ""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Prose>
              <p>
                Ordinary data parallelism is out for this model, because the weights alone are bigger than one GPU. Sharding everything
                across eight GPUs brings each one to about 69 GB, just under the 72 GB limit. It fits, but with so little room that a
                longer input or a bigger batch would break it. That&apos;s worth knowing before you book the machines.
              </p>
              <p>
                The best choice also depends on the wiring. Tensor parallelism talks constantly, so it suits GPUs inside one server with
                fast links. Methods that talk less are a better fit between servers.
              </p>
            </Prose>
          </Section>

          <Section id="serving" n={5} title="Serving a 13-billion-parameter model">
            <Prose>
              <p>
                The second case is a model that is already trained and needs to answer many people at once. At two bytes per weight it takes
                26 GB, which leaves most of an 80 GB GPU sitting empty with one user. Storing the weights in one byte each brings that to 13
                GB, and the space left over can hold more conversations.
              </p>
              <p>
                At 2,048 tokens, each conversation&apos;s cache takes about {cachePerUser.toFixed(1)} GB. Storing the cache in 8 bits as well
                halves it:
              </p>
            </Prose>
            <figure className="my-8 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-faint">
                  <tr className="border-b border-line">
                    {["Users at once", "Total with 16-bit cache", "Total with 8-bit cache"].map((h) => (
                      <th key={h} className="py-2 pr-4 font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {serving.map((s) => (
                    <tr key={s.users} className="border-b border-line">
                      <td className="py-3 pr-4">{s.users}</td>
                      <td className={`pr-4 ${s.users === 16 ? "text-[#C8102E] dark:text-[#F47725]" : ""}`}>{s.full.toFixed(1)} GB</td>
                      <td className={s.users === 32 ? "text-[#C8102E] dark:text-[#F47725]" : ""}>{s.half.toFixed(1)} GB</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Caption>8-bit weights plus cache, before activations and overhead. The two highlighted totals match: twice the users in the same memory.</Caption>
            </figure>
            <Prose>
              <p>
                Other techniques slow the growth further. A sliding window keeps only the most recent tokens. Grouped-query attention lets
                several parts of the model share the same cache. Each has a cost in quality or flexibility, so the framework treats them as
                options to compare.
              </p>
            </Prose>
          </Section>

          <Section id="measure" n={6} title="Where theory meets hardware">
            <Prose>
              <p>
                Fitting in memory is only half the question. The data also has to arrive fast enough, and a GPU rarely reaches the speed on
                its spec sheet. How close it gets depends on how the program reads its memory:
              </p>
            </Prose>
            <figure className="my-8">
              <div className="space-y-3">
                {access.map((a) => (
                  <div key={a.label} className="grid grid-cols-[130px_1fr] items-center gap-4 text-sm sm:grid-cols-[200px_1fr]">
                    <span className="text-dim">{a.label}</span>
                    <span className="flex items-center gap-3">
                      <span className="h-5 bg-[#F47725]" style={{ width: `${a.value * 0.75}%` }} />
                      <span className="whitespace-nowrap font-mono">{a.speed}</span>
                    </span>
                  </div>
                ))}
              </div>
              <Caption>Estimates used in the paper for an H100, which has a listed peak of 3.35 TB/s.</Caption>
            </figure>
            <Prose>
              <p>
                Transformers mix these patterns, so the framework starts from a realistic efficiency for each GPU, 75% for an H100, and
                adjusts it for the workload. Software takes its share too. PyTorch holds on to memory it has already freed, which we
                estimated adds 15 to 20% on top of the theory.
              </p>
              <p>
                This is why the paper argues for benchmarks alongside the math. I also built a suite that measured bandwidth, latency and
                memory fragmentation on NVIDIA GPUs and Apple M-series chips. Formulas tell you which setups are worth trying, and
                measurements tell you how far off the formulas are.
              </p>
            </Prose>
          </Section>

          <Section id="status" n={7} title="Where it stands">
            <Prose>
              <p>We submitted the paper to IPDPS, a conference on parallel and distributed computing. It wasn&apos;t accepted.</p>
              <p>
                Its main limit is that the two cases above are calculations. The next step would be to run the same setups on real hardware
                and publish the predictions next to the measurements.
              </p>
              <p>
                I kept going with the idea on my own. <Link href="/projects/hardperf" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">HardPerf</Link>{" "}
                is a personal project that grew out of this work.
              </p>
            </Prose>
            <p className="mt-8 text-sm leading-loose text-dim">
              Further reading: <Ext href="https://arxiv.org/abs/2205.14135">Flash Attention</Ext>,{" "}
              <Ext href="https://arxiv.org/abs/1604.06174">checkpointing</Ext>, <Ext href="https://arxiv.org/abs/2110.02861">8-bit optimizers</Ext>,{" "}
              <Ext href="https://arxiv.org/abs/1910.02054">sharded training</Ext>,{" "}
              <Ext href="https://news.skhynix.com/en/sk-hynix-redefines-its-vision-at-sk-ai-summit-2025-from-ai-memory-provider-to-creator/">SK hynix&apos;s direction</Ext>
            </p>
          </Section>
        </div>
      </div>
    </div>
  )
}
