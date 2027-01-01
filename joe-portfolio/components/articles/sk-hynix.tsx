import type { ReactNode } from "react"
import { Bars, Ext, Figure, Lead, Prose, Rows, Section, Sources, Table } from "./parts"

const growth = [
  { label: "Compute", width: 100, value: "3.0x" },
  { label: "Memory bandwidth", width: 53, value: "1.6x" },
  { label: "Connections between chips", width: 47, value: "1.4x" },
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
  [
    "Fully sharded (FSDP)",
    "The batch, plus stored weights, gradients and optimizer",
    "One shard of each, borrowing the rest when needed",
    "High: weights are gathered layer by layer",
  ],
]

// 2 (keys and values) x 40 layers x 40 heads x 128 dimensions x 2,048 tokens, at 2 bytes or 1 byte each.
const cachePerUser = (2 * 40 * 40 * 128 * 2048 * 2) / 1e9
const serving = [1, 16, 32].map((users) => ({
  users,
  full: 13 + users * cachePerUser,
  half: 13 + (users * cachePerUser) / 2,
}))

const access = [
  { label: "In order", width: 85, value: "2.85 TB/s" },
  { label: "In regular jumps", width: 65, value: "2.18 TB/s" },
  { label: "At random", width: 25, value: "0.84 TB/s" },
]

const changes: [string, string][] = [
  [
    "8-bit Adam",
    "Stores the optimizer's two extra values in one byte each. In this setup that halves the optimizer, from 280 GB to 140 GB.",
  ],
  [
    "Checkpointing",
    "Saves the activations of every fourth layer and works out the rest again when they're needed. That cuts activations by about 75%, for roughly 25% more computing.",
  ],
  [
    "Flash Attention",
    "Works through attention in small blocks and never stores the full grid of scores, so that memory stops growing with the square of the input length.",
  ],
]

const highlight = "text-[#C8102E] dark:text-[#F47725]"

function Formula({ children }: { children: ReactNode }) {
  return <p className="my-8 border-l-2 border-[#F47725] pl-5 font-serif text-xl leading-relaxed text-ink md:text-2xl">{children}</p>
}

export function SKHynixArticle() {
  return (
    <>
      <Prose>
        <Lead>
          SK hynix makes memory chips, including the high-bandwidth memory used in AI accelerators. Its stated direction is to be more than
          a parts supplier: it wants to help design the systems its memory goes into. To do that, you need to understand what AI models
          actually do with memory.
        </Lead>
        <p>
          That was the subject of my contract work, and of “A Memory Analysis and Optimization Framework for Machine Learning Workloads,” an
          unpublished paper I worked on with colleagues. We described a framework, with one tool for training and one for serving, that
          estimates how much memory a model will need, shows what is using it, and suggests what to change.
        </p>
      </Prose>

      <Section title="The problem">
        <Prose>
          <p>
            Teams often find out whether a model fits by trying it. They pick a batch size, a sequence length and a number of GPUs, start
            the job, and wait to see if it runs out of memory. Then they lower a setting and try again, on hardware that costs money by the
            hour.
          </p>
          <p>
            It&apos;s a problem that keeps getting worse, because processors have improved much faster than the memory feeding them. This
            gap is known as the memory wall.
          </p>
        </Prose>
        <Figure
          caption={
            <>
              Average growth every two years over two decades of server hardware. Data from{" "}
              <Ext href="https://arxiv.org/abs/2403.14123">Gholami et al., 2024</Ext>.
            </>
          }
        >
          <Bars items={growth} color="#F47725" />
        </Figure>
        <Prose>
          <p>
            The idea behind the paper is that memory use follows patterns. If you know the model, the settings and the hardware, most of the
            answer is arithmetic you can do before starting anything.
          </p>
        </Prose>
      </Section>

      <Section title="What fills the memory">
        <Prose>
          <p>Training and serving a model use memory differently, so we modeled them separately. Training has six parts:</p>
        </Prose>
        <Formula>weights + optimizer + gradients + activations + temporary buffers + overhead</Formula>
        <Prose>
          <p>
            The first three depend on the size of the model. Every weight has a gradient, which says how to adjust it, and the common Adam
            optimizer keeps two more values for each weight. So the model itself is only a fraction of what training needs.
          </p>
          <p>
            Activations are the intermediate results the model saves so it can learn from them. They grow with the batch size and the length
            of the input. In standard attention, every token is compared with every other token, so doubling the length takes four times the
            memory for those scores.
          </p>
          <p>Serving drops the gradients and the optimizer, but adds something new:</p>
        </Prose>
        <Formula>weights + activations + key-value cache + overhead</Formula>
        <Prose>
          <p>
            The cache holds what the model has already worked out about the conversation, so it doesn&apos;t have to start over for each new
            word. It grows with every token and every user, which makes it the part to watch.
          </p>
        </Prose>
      </Section>

      <Section title="Training a 70-billion-parameter model">
        <Prose>
          <p>
            The paper works through a team with a budget of 16 GPUs. Each NVIDIA H100 has 80 GB of memory, of which about 72 GB is usable.
            The starting setup needs 910 GB, or at least 13 GPUs. Three changes bring it down to 553 GB:
          </p>
        </Prose>
        <Figure caption="Calculated for a batch of 64 and inputs of 4,096 tokens, at two bytes per value. An optimizer kept at 32-bit precision would start at 560 GB.">
          <div className="space-y-6">
            {scenarios.map((s) => (
              <div key={s.field}>
                <div className="flex justify-between">
                  <span className="text-ink">{s.label}</span>
                  <span className="text-dim">
                    <span className="text-ink">{s.total} GB</span>, at least {s.gpus} GPUs
                  </span>
                </div>
                <div className="mt-2 flex h-12 bg-soft">
                  {parts.map((p) =>
                    p[s.field] ? (
                      <div
                        key={p.key}
                        title={`${p.key}: ${p[s.field]} GB`}
                        style={{ width: `${(p[s.field] / 910) * 100}%`, background: p.color }}
                      />
                    ) : null,
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Table
              head={["", "Before", "After"]}
              rows={parts.map((p) => [
                <>
                  <span className="mr-3 inline-block h-3 w-3 align-[-1px]" style={{ background: p.color }} />
                  {p.key}
                </>,
                p.before ? `${p.before} GB` : "Not counted",
                `${p.after} GB`,
              ])}
            />
          </div>
        </Figure>
        <Rows items={changes} />
        <Prose>
          <p>
            That&apos;s about 39% less memory without touching the size of the model. It also shows why a breakdown is more useful than a
            total. The weights and gradients didn&apos;t move at all. The savings came from the two parts people tend to forget.
          </p>
        </Prose>
      </Section>

      <Section title="Splitting it across GPUs">
        <Prose>
          <p>
            Even 553 GB has to be divided up. There are several ways to do that, and each one trades memory for communication between GPUs.
          </p>
        </Prose>
        <Figure wide>
          <Table minWidth={640} head={["Approach", "What gets divided", "What each GPU holds", "Communication"]} rows={strategies} />
        </Figure>
        <Prose>
          <p>
            Ordinary data parallelism is out for this model, because the weights alone are bigger than one GPU. Sharding everything across
            eight GPUs brings each one to about 69 GB, just under the 72 GB limit. It fits, but with so little room that a longer input or a
            bigger batch would break it. That&apos;s worth knowing before you book the machines.
          </p>
          <p>
            The best choice also depends on the wiring. Tensor parallelism talks constantly, so it suits GPUs inside one server with fast
            links. Methods that talk less are a better fit between servers.
          </p>
        </Prose>
      </Section>

      <Section title="Serving a 13-billion-parameter model">
        <Prose>
          <p>
            The second case is a model that is already trained and needs to answer many people at once. At two bytes per weight it takes 26
            GB, which leaves most of an 80 GB GPU sitting empty with one user. Storing the weights in one byte each brings that to 13 GB,
            and the space left over can hold more conversations.
          </p>
          <p>
            At 2,048 tokens, each conversation&apos;s cache takes about {cachePerUser.toFixed(1)} GB. Storing the cache in 8 bits as well
            halves it:
          </p>
        </Prose>
        <Figure caption="8-bit weights plus cache, before activations and overhead. The two highlighted totals match: twice the users in the same memory.">
          <Table
            head={["Users at once", "Total with 16-bit cache", "Total with 8-bit cache"]}
            rows={serving.map((s) => [
              s.users,
              <span className={s.users === 16 ? highlight : ""}>{s.full.toFixed(1)} GB</span>,
              <span className={s.users === 32 ? highlight : ""}>{s.half.toFixed(1)} GB</span>,
            ])}
          />
        </Figure>
        <Prose>
          <p>
            Other techniques slow the growth further. A sliding window keeps only the most recent tokens. Grouped-query attention lets
            several parts of the model share the same cache. Each has a cost in quality or flexibility, so the framework treats them as
            options to compare.
          </p>
        </Prose>
      </Section>

      <Section title="Where theory meets hardware">
        <Prose>
          <p>
            Fitting in memory is only half the question. The data also has to arrive fast enough, and a GPU rarely reaches the speed on its
            spec sheet. How close it gets depends on how the program reads its memory:
          </p>
        </Prose>
        <Figure caption="Estimates used in the paper for an H100, which has a listed peak of 3.35 TB/s.">
          <Bars items={access} color="#F47725" />
        </Figure>
        <Prose>
          <p>
            Transformers mix these patterns, so the framework starts from a realistic efficiency for each GPU, 75% for an H100, and adjusts
            it for the workload. Software takes its share too. PyTorch holds on to memory it has already freed, which we estimated adds 15
            to 20% on top of the theory.
          </p>
          <p>
            This is why the paper argues for benchmarks alongside the math. I also built a suite that measured bandwidth, latency and memory
            fragmentation on NVIDIA GPUs and Apple M-series chips. Formulas tell you which setups are worth trying, and measurements tell
            you how far off the formulas are.
          </p>
        </Prose>
      </Section>

      <Section title="What comes next">
        <Prose>
          <p>
            The paper&apos;s main limit is that the two cases above are calculations. The next step would be to run the same setups on real
            hardware and publish the predictions next to the measurements.
          </p>
          <p>
            I kept going with the idea on my own. <Ext href="/projects/hardperf">HardPerf</Ext> is a personal project that grew out of this
            work.
          </p>
        </Prose>
      </Section>

      <Sources>
        <Ext href="https://arxiv.org/abs/2205.14135">Flash Attention</Ext>, <Ext href="https://arxiv.org/abs/1604.06174">checkpointing</Ext>
        , <Ext href="https://arxiv.org/abs/2110.02861">8-bit optimizers</Ext>,{" "}
        <Ext href="https://arxiv.org/abs/1910.02054">sharded training</Ext>,{" "}
        <Ext href="https://news.skhynix.com/en/sk-hynix-redefines-its-vision-at-sk-ai-summit-2025-from-ai-memory-provider-to-creator/">
          SK hynix&apos;s direction
        </Ext>
      </Sources>
    </>
  )
}
