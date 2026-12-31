import Link from "next/link"
import { H2, Prose } from "./parts"

const answers = [
  ["Will it fit?", "A clear yes or no for the GPU you name, with the room left over or the amount you're short."],
  ["What's using the memory?", "A breakdown into weights, optimizer, gradients, activations and everything else."],
  ["What should I change?", "Suggestions matched to the biggest part, such as Flash Attention for long inputs or checkpointing for activations."],
  ["What if I add GPUs?", "The same estimate per GPU, with the communication cost of splitting the work."],
]

const strategies = [
  ["data_parallel", "The model already fits on one GPU and you want to go faster."],
  ["tensor_parallel", "The model is too big, and the GPUs have fast links between them."],
  ["pipeline_parallel", "The model is very large and you can accept some idle time."],
  ["hybrid", "Nothing simpler fits."],
]

export function HardPerfArticle() {
  return (
    <div>
      <header className="overflow-hidden rounded-[3px] bg-[#1b1a18] text-[#eae6dc]">
        <div className="grid gap-10 p-6 md:grid-cols-2 md:items-center md:gap-14 md:p-12">
          <div>
            <p className="text-sm text-[#a8a296]">HardPerf · 2025 · Personal project</p>
            <h1 className="mt-4 text-balance font-serif text-[2.4rem] leading-[1.08] md:text-[3.25rem]">Check if it fits before you train it</h1>
            <Link
              href="https://github.com/josephy02/HardPerf"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-[#eae6dc] px-4 py-2 text-sm text-[#1b1a18] hover:bg-white"
            >
              Source code ↗
            </Link>
          </div>
          <pre className="overflow-x-auto font-mono text-[13px] leading-loose">
            <span className="text-[#a8a296]"># 13B model, batch of 32, on four H100s</span>
            {`
python mprofile_training.py \\
  transformer 13.0 32 \\
  --sequence-length 4096 \\
  --gpu-type "NVIDIA H100" \\
  --gpus 4 \\
  --strategy tensor_parallel \\
  --bottlenecks`}
          </pre>
        </div>
      </header>

      <Prose className="mt-14 max-w-[720px]">
        <p>
          HardPerf is a command-line tool that estimates the memory a training run will need. You describe the model and the hardware, and
          it does the math without using a GPU.
        </p>
        <p>
          It grew out of <Link href="/work/sk-hynix" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">similar work I did at SK hynix</Link>.
          The code is public, and it runs from a terminal.
        </p>
      </Prose>

      <dl className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
        {answers.map(([q, a]) => (
          <div key={q} className="border-t border-line pt-5">
            <dt className="font-serif text-2xl">{q}</dt>
            <dd className="mt-3 text-dim">{a}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-20 grid gap-8 md:grid-cols-[300px_1fr] md:gap-16">
        <H2>Hardware is fixed, software is flexible</H2>
        <Prose>
          <p>
            Most people can&apos;t swap the GPUs they have. They can change the batch size, the precision, the attention method and how the
            work is divided. So HardPerf starts from the hardware you name and looks for what you can change around it.
          </p>
          <p>
            It looks at sequence length closely, because that&apos;s where people get caught out. In standard attention, four times the input
            length means sixteen times the memory for attention scores, so a setup that works in a short test can fail on real documents.
          </p>
        </Prose>
      </section>

      <section className="mt-20 grid gap-8 md:grid-cols-[300px_1fr] md:gap-16">
        <H2>Four ways to split the work</H2>
        <dl>
          {strategies.map(([name, when]) => (
            <div key={name} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[190px_1fr]">
              <dt className="font-mono text-sm leading-6">{name}</dt>
              <dd className="text-dim">{when}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20 grid gap-8 md:grid-cols-[300px_1fr] md:gap-16">
        <H2>Still in progress</H2>
        <Prose>
          <p>
            HardPerf covers training only for now, and it knows transformers best. Its numbers are rough estimates, not measurements.
            Use it to rule out setups, then measure the ones that are left. Serving is the next thing to add.
          </p>
        </Prose>
      </section>
    </div>
  )
}
