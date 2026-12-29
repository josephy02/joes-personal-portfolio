import type { ReactNode } from "react"
import { LogoTile } from "@/components/logo-tile"
import { Caption, Ext, Prose } from "./parts"

const contents = [
  ["problem", "The problem"],
  ["wall", "Why memory"],
  ["measure", "Measuring"],
  ["predict", "Predicting"],
  ["split", "Splitting the model"],
  ["limits", "Limits"],
]

const growth = [
  { label: "Compute", value: 3.0 },
  { label: "Memory bandwidth", value: 1.6 },
  { label: "Connections between chips", value: 1.4 },
]

// Two bytes per value; Adam keeps two extra values per weight.
const sizes = [7, 13, 70].map((b) => ({ b, weights: b * 2, gradients: b * 2, optimizer: b * 4, total: b * 8 }))

const strategies = [
  ["Data parallel", "Every GPU holds the full model and a share of the data", "Low", "The model already fits on one GPU"],
  ["Tensor parallel", "Each layer is cut into pieces across GPUs", "High", "The model is too big and the GPUs are closely connected"],
  ["Pipeline parallel", "Different layers live on different GPUs", "Medium", "The model is very large and some idle time is acceptable"],
  ["Hybrid", "A mix of all three", "Highest", "Nothing simpler fits"],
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

export function SKHynixArticle() {
  return (
    <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
      <aside className="text-sm lg:sticky lg:top-24 lg:self-start">
        <LogoTile slug="sk-hynix" name="SK hynix" className="mb-5 aspect-[2/1] max-w-[320px]" />
        <p className="text-ink">SK hynix</p>
        <p className="mt-1 text-dim">AI/ML Engineer (Contract)</p>
        <p className="text-dim">San Jose, CA</p>
        <p className="text-dim">May to Sept 2025</p>
        <p className="mt-4 text-dim">Python, C++, SQLite</p>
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
          Predicting GPU memory before a training run
        </h1>
        <Prose className="mt-6">
          <p>
            SK hynix makes memory chips, including the high-bandwidth memory used in AI accelerators. Its stated direction is to be
            more than a parts supplier: it wants to help design the systems its memory goes into. To do that, you need to understand
            what AI workloads actually do to memory. My contract work was on tools for that, first measuring it and then predicting it.
          </p>
        </Prose>

        <div className="mt-14 space-y-14">
          <Section id="problem" n={1} title="The problem">
            <Prose>
              <p>
                Someone wants to train a model. They choose a batch size, a sequence length and a number of GPUs, start the job, and it
                stops with an out-of-memory error. They lower one setting and try again. Each attempt uses hardware that is billed by
                the hour, and a job can also fail well after it starts, when an unusually long input comes through.
              </p>
              <p>
                Yet most of what determines memory use is known in advance: the size of the model, the precision of its numbers, the
                optimizer, and the shape of the data. You should be able to rule out a hopeless setup before launching it.
              </p>
            </Prose>
          </Section>

          <Section id="wall" n={2} title="Why memory is the constraint">
            <Prose>
              <p>
                Processors have improved much faster than the memory feeding them. When data can&apos;t arrive fast enough, the processor
                waits, and buying a faster one doesn&apos;t help. This is known as the memory wall.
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
                <Ext href="https://dl.acm.org/doi/10.1109/MM.2024.3373763">Gholami et al., 2024</Ext>.
              </Caption>
            </figure>
            <Prose>
              <p>
                There are two separate questions here. Capacity asks whether everything fits. Bandwidth asks whether it moves quickly
                enough. A workload can pass one and fail the other, so the tools had to look at both.
              </p>
            </Prose>
          </Section>

          <Section id="measure" n={3} title="Measuring what hardware really does">
            <Prose>
              <p>
                Specification sheets list peak numbers that real programs rarely reach. I built a benchmarking suite that ran training
                and inference workloads on both NVIDIA GPUs and Apple M-series chips. Those two are a useful comparison: one has
                dedicated GPU memory, and the other shares a single pool between the processor and the GPU.
              </p>
              <p>It looked at:</p>
            </Prose>
            <dl className="my-6 text-base">
              {[
                ["Throughput", "How much compute the workload achieves, compared with the peak"],
                ["Bandwidth", "How quickly data moves between memory and the processor"],
                ["Latency", "How long a single operation takes, which matters most when serving users"],
                ["Fragmentation", "Memory that is free but split into pieces too small to use"],
                ["Framework overhead", "What the software takes before your model gets anything"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-t border-line py-3 sm:grid-cols-[180px_1fr]">
                  <dt>{k}</dt>
                  <dd className="text-dim">{v}</dd>
                </div>
              ))}
            </dl>
            <Prose>
              <p>
                Results went into a SQLite database, and each run produced a written report. Benchmarks are noisy, since temperature,
                drivers and background processes all shift the numbers. Keeping the history made it possible to tell a real change from
                a lucky run.
              </p>
            </Prose>
          </Section>

          <Section id="predict" n={4} title="Predicting memory with arithmetic">
            <Prose>
              <p>
                The second tool, HardPerf, works in the other direction. You describe a training run and it estimates the memory needed,
                part by part, without using a GPU.
              </p>
            </Prose>
            <pre className="my-6 overflow-x-auto rounded-[3px] bg-[#1b1a18] p-5 font-mono text-sm leading-relaxed text-[#eae6dc]">
              {`python mprofile_training.py transformer 13.0 32 \\
  --sequence-length 4096 --gpu-type "NVIDIA H100" \\
  --bottlenecks`}
            </pre>
            <Prose>
              <p>
                The surprise for many people is how small the model is compared with everything around it. During training, every weight
                also needs a gradient. A common optimizer, Adam, keeps two more values for each. At two bytes per value, that comes to
                about eight bytes per parameter before any data goes in:
              </p>
            </Prose>
            <figure className="my-8 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="text-faint">
                  <tr className="border-b border-line">
                    {["Model", "Weights", "Gradients", "Optimizer", "Total", "One 80 GB GPU?"].map((h) => (
                      <th key={h} className="py-2 pr-4 font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {sizes.map((s) => (
                    <tr key={s.b} className="border-b border-line">
                      <td className="py-3 pr-4 font-sans">{s.b} billion</td>
                      <td className="pr-4">{s.weights} GB</td>
                      <td className="pr-4">{s.gradients} GB</td>
                      <td className="pr-4">{s.optimizer} GB</td>
                      <td className="pr-4">{s.total} GB</td>
                      <td className="font-sans">{s.total <= 80 ? "Yes, with room for data" : `No, ${Math.ceil(s.total / 80)} or more`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Caption>Worked by hand at 16-bit precision. Many real setups keep some values at 32-bit, which needs more.</Caption>
            </figure>
            <Prose>
              <p>
                Then comes the data. The model stores intermediate results, called activations, so it can learn from them. These grow with
                batch size and sequence length. In standard attention, every token is compared with every other token, so four times the
                sequence length means sixteen times the attention memory. A setup that works at 2,000 tokens can fail badly at 8,000.
              </p>
              <p>
                That&apos;s why HardPerf shows a breakdown as well as a total. If attention is the problem, a more memory-efficient version
                such as Flash Attention fixes it, and more GPUs would mostly waste money. If activations are, you can recompute some of
                them instead of storing them. If the optimizer is, the model has to be split.
              </p>
            </Prose>
          </Section>

          <Section id="split" n={5} title="Splitting a model across GPUs">
            <Prose>
              <p>
                There is more than one way to divide the work, and each trades memory for communication. HardPerf compares four, because
                the one that uses the least memory is often not the one that finishes first.
              </p>
            </Prose>
            <div className="my-8 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="text-faint">
                  <tr className="border-b border-line">
                    {["Approach", "What gets divided", "Communication", "Makes sense when"].map((h) => (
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
          </Section>

          <Section id="limits" n={6} title="Limits">
            <Prose>
              <p>
                HardPerf is an estimator. It covers training and not yet inference, it knows transformers best, and it depends on
                assumptions about how efficient the software is. The right way to use it is to narrow twenty possible setups to two or
                three, then benchmark those.
              </p>
              <p>
                That&apos;s also why the two tools belong together. Measurements show where the estimates are off, and estimates tell you
                which measurements are worth paying for.
              </p>
            </Prose>
            <p className="mt-8 text-sm text-dim">
              Code: <Ext href="https://github.com/josephy02/HardPerf">github.com/josephy02/HardPerf</Ext>. On SK hynix&apos;s direction:{" "}
              <Ext href="https://news.skhynix.com/en/sk-hynix-redefines-its-vision-at-sk-ai-summit-2025-from-ai-memory-provider-to-creator/">company newsroom</Ext>.
            </p>
          </Section>
        </div>
      </div>
    </div>
  )
}
