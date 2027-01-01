import { Ext, Figure, Lead, Prose, Rows, Section, Sources, Table } from "./parts"

const moments = [
  {
    time: "0:04",
    said: "“Okay, my lazy weeknight noodles.”",
    shown: "Dry noodles, about two portions",
    text: "15 MIN NOODLES",
    learned: "Name, time and servings",
  },
  {
    time: "0:11",
    said: "“Big spoon of this.”",
    shown: "Peanut butter, one heaped tablespoon",
    text: "None",
    learned: "Peanut butter, about 2 tbsp. Contains peanuts",
  },
  { time: "0:17", said: "“And some soy, maybe two.”", shown: "Two pours from a tablespoon", text: "None", learned: "Soy sauce, 2 tbsp" },
  {
    time: "0:26",
    said: "Music only",
    shown: "Water from the noodle pot goes into the sauce",
    text: "don't skip this!!",
    learned: "Save some noodle water and thin the sauce with it",
  },
  {
    time: "0:38",
    said: "“Until it looks like that.”",
    shown: "Glossy sauce that coats the noodles",
    text: "None",
    learned: "Toss until glossy, about 1 minute",
  },
]

const people: [string, string][] = [
  ["Allergic to peanuts", "Swaps in sunflower seed butter, and says so at the top. The warning stays even if the swap is undone."],
  ["Cooking for five", "Scales the noodles and sauce, and splits the tossing into two batches because one pan won't hold it."],
  ["New to cooking", "Adds when to save the noodle water, since that is the step people miss, and shows the frame of the finished sauce."],
]

export function StartupArticle() {
  return (
    <>
      <Prose>
        <Lead>
          People save far more recipe videos than they ever cook. The video is good at making you want the dish, and bad at helping you make
          it. The amounts go by too fast, the steps are out of order, and you end up scrubbing back and forth with sauce on your hands.
        </Lead>
        <p>
          Apps like <Ext href="https://www.recime.app/">ReciMe</Ext> showed how many people want help with this. My goal was to go further
          on two things: understand everything in the video, both audio and visuals, and shape the result around the person cooking it.
        </p>
      </Prose>

      <Section title="Reading one video, moment by moment">
        <Prose>
          <p>
            Here&apos;s an invented 45-second video, broken down the way I thought about the problem. No single column gives you a recipe
            you could cook from.
          </p>
        </Prose>
        <Figure wide>
          <Table
            minWidth={820}
            head={["Time", "Said", "Shown", "On-screen text", "What we learn"]}
            rows={moments.map((m) => [m.time, m.said, m.shown, m.text, <span className="text-ink">{m.learned}</span>])}
          />
        </Figure>
        <Prose>
          <p>
            “Big spoon of this” means nothing without the picture. The noodle water is never mentioned out loud. The soy sauce is the
            opposite: brown liquid from an unlabeled bottle could be several things, and only the voice settles it.
          </p>

          <p>
            Research backs this up. One study of cooking videos found that in{" "}
            <Ext href="https://aclanthology.org/2020.nlpbt-1.4.pdf">nearly 30% of its annotations</Ext>, part of the step couldn&apos;t be
            found directly in the transcript. Another found that{" "}
            <Ext href="https://aclanthology.org/K19-1039/">speech and visuals together</Ext> did better than either one alone.
          </p>
        </Prose>
      </Section>

      <Section title="The same noodles, for three different people">
        <Prose>
          <p>
            Getting the recipe right is half of it. A recipe is written for nobody in particular, so every cook has to translate it for
            their own kitchen, diet and skill. I wanted the app to do that translation.
          </p>
        </Prose>
        <Rows items={people} />
      </Section>

      <Section title="Remembering the person">
        <Prose>
          <p>
            To do this without a long form at sign-up, the app needs memory. I built agents with LangChain and gave them long-term memory in
            a vector database, which finds information by meaning. When someone opens a noodle recipe, the system can recall what&apos;s
            relevant, like a peanut allergy or a dislike of spice, and leave out what isn&apos;t.
          </p>
          <p>
            Preferences aren&apos;t all equal, though. “Doesn&apos;t love cilantro” is a hint. An allergy is a rule. Treating them the same
            way would either make the app annoying or make it dangerous.
          </p>
        </Prose>
      </Section>

      <Section title="The danger of a recipe that looks finished">
        <Prose>
          <p>
            Language models fill gaps with something plausible. If the video never gives an oven temperature, a model will happily write
            350°F, and the page will look complete. The cook can&apos;t tell which numbers came from the video and which were made up.
          </p>
          <p>
            So evaluation took up a lot of the work: checking each ingredient, amount and step against the source, and counting an invented
            detail as a failure even when it sounded right. A visible gap is better than a confident guess, because the cook can deal with a
            gap.
          </p>
          <p>
            I worked on this until May 2025. The two problems at its center, combining different kinds of input and knowing when a model is
            guessing, are ones I still work on.
          </p>
        </Prose>
      </Section>

      <Sources>
        <Ext href="https://www.recime.app/">ReciMe</Ext>,{" "}
        <Ext href="https://aclanthology.org/2020.nlpbt-1.4.pdf">what cooking transcripts leave out</Ext>,{" "}
        <Ext href="https://aclanthology.org/K19-1039/">combining speech and visuals</Ext>
      </Sources>
    </>
  )
}
