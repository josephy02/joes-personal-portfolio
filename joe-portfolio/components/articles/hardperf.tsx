import { Ext, Figure, Lead, Prose, Rows, Section } from "./parts"

const answers: [string, string][] = [
  ["Will it fit?", "A clear yes or no for the GPU you name, with the room left over or the amount you're short."],
  ["What's using the memory?", "A breakdown into weights, optimizer, gradients, activations and everything else."],
  [
    "What should I change?",
    "Suggestions matched to the biggest part, such as Flash Attention for long inputs or checkpointing for activations.",
  ],
  ["What if I add GPUs?", "The same estimate per GPU, with the communication cost of splitting the work."],
]

const strategies: [string, string][] = [
  ["data_parallel", "The model already fits on one GPU and you want to go faster."],
  ["tensor_parallel", "The model is too big, and the GPUs have fast links between them."],
  ["pipeline_parallel", "The model is very large and you can accept some idle time."],
  ["hybrid", "Nothing simpler fits."],
]

export function HardPerfArticle() {
  return (
    <>
      <Prose>
        <Lead>
          HardPerf is a command-line tool that estimates the memory a training run will need. You describe the model and the hardware, and
          it does the math without using a GPU.
        </Lead>
        <p>
          It&apos;s a personal project that grew out of <Ext href="/work/sk-hynix">similar work I did at SK hynix</Ext>. The code is public,
          and it runs from a terminal.
        </p>
      </Prose>

      <Section title="What it answers">
        <Prose>
          <p>You give it one command, and it comes back with four answers.</p>
        </Prose>
        <Figure>
          <pre className="overflow-x-auto rounded-[3px] bg-[#1b1a18] p-6 font-mono text-[13px] leading-loose text-[#eae6dc] md:p-8">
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
        </Figure>
        <Rows items={answers} />
      </Section>

      <Section title="Hardware is fixed, software is flexible">
        <Prose>
          <p>
            Most people can&apos;t swap the GPUs they have. They can change the batch size, the precision, the attention method and how the
            work is divided. So HardPerf starts from the hardware you name and looks for what you can change around it.
          </p>
          <p>
            It looks at sequence length closely, because that&apos;s where people get caught out. In standard attention, four times the
            input length means sixteen times the memory for attention scores, so a setup that works in a short test can fail on real
            documents.
          </p>
        </Prose>
      </Section>

      <Section title="Four ways to split the work">
        <Prose>
          <p>When a model needs more than one GPU, you choose how the work is divided:</p>
        </Prose>
        <Rows items={strategies} />
      </Section>

      <Section title="Still in progress">
        <Prose>
          <p>
            HardPerf covers training only for now, and it knows transformers best. Its numbers are rough estimates, not measurements. Use it
            to rule out setups, then measure the ones that are left. Serving is the next thing to add.
          </p>
        </Prose>
      </Section>
    </>
  )
}
