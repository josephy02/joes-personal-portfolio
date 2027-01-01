import { Ext, Figure, Lead, Prose, Rows, Section, Sources } from "./parts"

const numbers = [
  { value: "3M", label: "customer care calls a week, before the company's push to reduce them" },
  { value: "75%", label: "reduction in calls T-Mobile set as its goal in 2024" },
  { value: "50%", label: "reduction reported by February 2026" },
  { value: "57", label: "languages the T-Life assistant supports" },
]

const turn: [string, string][] = [
  ["Listen", "Take in the audio itself, including pace and tone, and notice when the customer interrupts."],
  ["Work out the intent", "Separate what was asked from what is needed. One sentence can hold two or three requests."],
  ["Look things up", "Get the customer's real plan, bill, eligibility and prices from live systems. The model should never guess these."],
  ["Apply policy", "Bring in only the rules that matter for this step, so the answer is allowed as well as helpful."],
  ["Act, with permission", "Make the change once the customer agrees, then check that it actually went through."],
  ["Hand over if needed", "Pass the conversation to a person with its history, so the customer doesn't start again."],
]

export function TMobileArticle() {
  return (
    <>
      <Prose>
        <Lead>
          T-Mobile&apos;s mission is to “be the best in the world at connecting customers to their world.” For most people, that connection
          is invisible until something goes wrong: a bill they don&apos;t recognize, an upgrade they can&apos;t work out, a trip abroad next
          week. Then it depends on how quickly someone understands the problem and fixes it.
        </Lead>
        <p>
          I work on that moment. I&apos;m on the team building IntentCX, the customer experience platform T-Mobile is developing with
          OpenAI. My focus is speech-to-speech customer service, built in-house, and the AI inside T-Life, the T-Mobile app.
        </p>
      </Prose>

      <dl className="my-16 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:-mx-24">
        {numbers.map((n) => (
          <div key={n.value} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-sm leading-snug text-dim">{n.label}</dt>
            <dd className="font-serif text-5xl text-[#E20074] md:text-6xl">{n.value}</dd>
          </div>
        ))}
      </dl>

      <Section title="Why most phone support is frustrating">
        <Prose>
          <p>
            Older support systems start with a list. A team decides which reasons people might have for calling, and writes a response for
            each. The caller then has to find their problem on the list. That works for “pay my bill” and falls apart when someone has two
            problems, or doesn&apos;t know the company&apos;s name for the thing they need.
          </p>
          <p>
            IntentCX was announced in 2024 with a different starting point: work out what the customer is trying to do from their own words
            and their history, then choose the next step. The difference is easiest to see with one sentence.
          </p>
        </Prose>

        <Figure wide caption="An example I wrote to show the idea. It isn't a real customer conversation.">
          <p className="mx-auto max-w-[620px] text-center font-serif text-2xl leading-snug text-ink md:text-3xl">
            “My bill went up again, and I&apos;m going to Japan on Friday. Do I need to add something?”
          </p>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line md:grid-cols-2">
            <div className="bg-paper p-6 md:p-8">
              <p className="text-sm text-faint">A phone menu hears</p>
              <p className="mt-3 text-lg text-ink">“Billing.”</p>
              <p className="mt-3 text-dim">
                It sends the call to the billing queue. The trip gets lost, and the customer explains it again to whoever picks up.
              </p>
            </div>
            <div className="bg-paper p-6 md:p-8">
              <p className="text-sm text-faint">An intent-based system hears</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink">
                <li>Explain this increase, using my last few bills.</li>
                <li>Check whether my plan already covers Japan.</li>
                <li>If it doesn&apos;t, offer the right option before Friday.</li>
                <li>I&apos;ve been surprised by a charge before, so tell me the cost first.</li>
              </ol>
            </div>
          </div>
        </Figure>
      </Section>

      <Section title="Why speech-to-speech">
        <Prose>
          <p>
            The usual way to build a voice agent is to connect three models. The first turns speech into text, the second writes a reply,
            and the third reads it out. It&apos;s a sensible design with clear boundaries, but each handoff adds a delay, and the model
            making the decisions only sees a transcript. “That&apos;s fine” looks the same whether the person is happy or giving up.
          </p>
          <p>
            A speech-to-speech model takes in audio and answers in audio. Replies come faster, and more of the tone is kept in both
            directions. That matters in customer service, where a one-second silence feels like being ignored and people often call because
            they are already stressed.
          </p>
          <p>
            There are real downsides. With three models, you have text at every step, so it&apos;s clear where an answer went wrong. With
            one, there&apos;s less to inspect, it&apos;s harder to force exact wording, and transcripts can arrive late. You need stronger
            testing and firmer limits around the model to make up for it.
          </p>
        </Prose>
      </Section>

      <Section title="What has to happen in a single reply">
        <Prose>
          <p>
            A natural voice is the part people notice. Most of the difficulty is in the few seconds behind it. In general terms, an
            assistant that can act on someone&apos;s account has to do all of this without making the conversation feel slow:
          </p>
        </Prose>

        <Rows numbered items={turn} />
      </Section>

      <Section title="Voice and screen together">
        <Prose>
          <p>
            In T-Life, the assistant isn&apos;t limited to talking. It began rolling out in August 2025 for phone upgrades, just before I
            joined, and people can ask about devices, promotions and eligibility while the app shows the options.
          </p>
          <p>
            The two suit different jobs. It&apos;s much quicker to say “I mostly take photos of my kids playing soccer” than to find the
            right filter. Comparing three phones is much easier when you can see them. A good assistant uses speech for the messy question
            and the screen for the detailed answer.
          </p>
        </Prose>
      </Section>

      <Section title="How do you know it works?">
        <Prose>
          <p>
            This is the question I find most interesting. An assistant can sound confident, polite and completely wrong. It can also say
            “you&apos;re all set” when nothing changed on the account. So you can&apos;t judge it by listening to a few good calls.
          </p>
          <p>
            You have to test the whole path: whether it understood the request, called the right system, got the right result, and told the
            customer the truth about it. The published figure for T-Life is more than 1,000 conversation scenarios. The useful ones are
            awkward, like someone changing their mind halfway through, or asking for something policy doesn&apos;t allow.
          </p>
        </Prose>
      </Section>

      <Section title="My part">
        <Prose>
          <p>
            I work on the language-model systems behind these experiences, including intent detection and agent workflows, from first
            prototype through to production. That includes benchmarking, evaluation and monitoring once something is live, alongside data
            scientists, engineers and product managers.
          </p>
          <p>
            The work is ongoing and much of it is internal. The figures here are public, and the steps above describe this kind of system in
            general, not T-Mobile&apos;s own architecture.
          </p>
        </Prose>
      </Section>

      <Sources>
        <Ext href="https://www.t-mobile.com/news/business/t-mobile-launches-intentcx-with-openai">IntentCX announcement</Ext>,{" "}
        <Ext href="https://www.lightreading.com/ai-machine-learning/t-mobile-taps-openai-to-reduce-customer-churn">
          Light Reading on call volume
        </Ext>
        , <Ext href="https://www.youtube.com/watch?v=CuGLWQBGdwE">February 2026 results</Ext>,{" "}
        <Ext href="https://www.thedrum.com/awards-case-study/1-000-conversation-scenarios-made-t-mobile-s-ai-feel-like-none-of-them">
          The Drum on the T-Life assistant
        </Ext>
        , <Ext href="https://docs.livekit.io/agents/models/pipelines/">LiveKit on voice pipelines</Ext>
      </Sources>
    </>
  )
}
