import { LogoTile } from "@/components/logo-tile"
import { Ext, H2, Prose } from "./parts"

const moments = [
  { time: "0:04", said: "“Okay, my lazy weeknight noodles.”", shown: "Dry noodles, about two portions", text: "15 MIN NOODLES", learned: "Name, time and servings" },
  { time: "0:11", said: "“Big spoon of this.”", shown: "Peanut butter, one heaped tablespoon", text: "None", learned: "Peanut butter, about 2 tbsp. Contains peanuts" },
  { time: "0:17", said: "“And some soy, maybe two.”", shown: "Two pours from a tablespoon", text: "None", learned: "Soy sauce, 2 tbsp" },
  { time: "0:26", said: "Music only", shown: "Water from the noodle pot goes into the sauce", text: "don't skip this!!", learned: "Save some noodle water and thin the sauce with it" },
  { time: "0:38", said: "“Until it looks like that.”", shown: "Glossy sauce that coats the noodles", text: "None", learned: "Toss until glossy, about 1 minute" },
]

const people = [
  { who: "Allergic to peanuts", change: "Swaps in sunflower seed butter, and says so at the top. The warning stays even if the swap is undone." },
  { who: "Cooking for five", change: "Scales the noodles and sauce, and splits the tossing into two batches because one pan won't hold it." },
  { who: "New to cooking", change: "Adds when to save the noodle water, since that is the step people miss, and shows the frame of the finished sauce." },
]

export function StartupArticle() {
  return (
    <div>
      <LogoTile slug="stealth-startup" name="Stealth Startup" className="mb-12 h-40 md:h-52" />
      <header className="grid gap-8 md:grid-cols-[1fr_280px] md:items-end">
        <h1 className="max-w-[760px] text-balance font-serif text-[2.6rem] leading-[1.06] md:text-[4rem]">
          Turning cooking videos into recipes made for you
        </h1>
        <p className="text-sm leading-relaxed text-dim">
          Founder, stealth startup
          <br />
          Seattle, WA
          <br />
          Oct 2024 to May 2025
          <br />
          LangChain, vector databases, LLMs
        </p>
      </header>

      <Prose className="mt-12 max-w-[720px]">
        <p>
          People save far more recipe videos than they ever cook. The video is good at making you want the dish, and bad at helping you
          make it. The amounts go by too fast, the steps are out of order, and you end up scrubbing back and forth with sauce on your
          hands.
        </p>
        <p>
          Apps like <Ext href="https://www.recime.app/">ReciMe</Ext> showed how many people want help with this. My goal was to go
          further on two things: understand everything in the video, both audio and visuals, and shape the result around the person
          cooking it.
        </p>
      </Prose>

      <section className="mt-20">
        <div className="max-w-[720px]">
          <H2>Reading one video, moment by moment</H2>
          <Prose className="mt-5">
            <p>
              Here&apos;s an invented 45-second video, broken down the way I thought about the problem. No single column gives you a recipe
              you could cook from.
            </p>
          </Prose>
        </div>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="text-sm text-faint">
              <tr>
                {["", "Said", "Shown", "On-screen text", "What we learn"].map((h, i) => (
                  <th key={i} className={`pb-3 pr-6 font-normal ${i === 4 ? "bg-[#4E8D7D]/10 px-4 pt-3" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {moments.map((m) => (
                <tr key={m.time} className="border-t border-line align-top">
                  <td className="w-16 py-4 pr-6 font-mono text-sm text-faint">{m.time}</td>
                  <td className="py-4 pr-6 text-dim">{m.said}</td>
                  <td className="py-4 pr-6 text-dim">{m.shown}</td>
                  <td className="py-4 pr-6 text-dim">{m.text}</td>
                  <td className="w-[260px] bg-[#4E8D7D]/10 px-4 py-4 text-ink">{m.learned}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
        <Prose>
          <p>
            “Big spoon of this” means nothing without the picture. The noodle water is never mentioned out loud. The soy sauce is the
            opposite: brown liquid from an unlabeled bottle could be several things, and only the voice settles it.
          </p>
        </Prose>
        <Prose>
          <p>
            Research backs this up. One study of cooking videos found that in{" "}
            <Ext href="https://aclanthology.org/2020.nlpbt-1.4.pdf">nearly 30% of its annotations</Ext>, part of the step couldn&apos;t be
            found directly in the transcript. Another found that <Ext href="https://aclanthology.org/K19-1039/">speech and visuals together</Ext>{" "}
            did better than either one alone.
          </p>
        </Prose>
      </div>

      <section className="mt-20">
        <div className="max-w-[720px]">
          <H2>The same noodles, for three different people</H2>
          <Prose className="mt-5">
            <p>
              Getting the recipe right is half of it. A recipe is written for nobody in particular, so every cook has to translate it for
              their own kitchen, diet and skill. I wanted the app to do that translation.
            </p>
          </Prose>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {people.map((p) => (
            <div key={p.who} className="border-t-2 border-[#4E8D7D] pt-4">
              <h3 className="font-serif text-2xl">{p.who}</h3>
              <p className="mt-3 text-dim">{p.change}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 max-w-[720px]">
        <H2>Remembering the person</H2>
        <Prose className="mt-5">
          <p>
            To do this without a long form at sign-up, the app needs memory. I built agents with LangChain and gave them long-term memory
            in a vector database, which finds information by meaning. When someone opens a noodle recipe, the system can recall what&apos;s
            relevant, like a peanut allergy or a dislike of spice, and leave out what isn&apos;t.
          </p>
          <p>
            Preferences aren&apos;t all equal, though. “Doesn&apos;t love cilantro” is a hint. An allergy is a rule. Treating them the same way
            would either make the app annoying or make it dangerous.
          </p>
        </Prose>
      </section>

      <section className="mt-16 max-w-[720px]">
        <H2>The danger of a recipe that looks finished</H2>
        <Prose className="mt-5">
          <p>
            Language models fill gaps with something plausible. If the video never gives an oven temperature, a model will happily write
            350°F, and the page will look complete. The cook can&apos;t tell which numbers came from the video and which were made up.
          </p>
          <p>
            So evaluation took up a lot of the work: checking each ingredient, amount and step against the source, and counting an invented
            detail as a failure even when it sounded right. A visible gap is better than a confident guess, because the cook can deal with
            a gap.
          </p>
          <p>
            I worked on this until May 2025. The two problems at its center, combining different kinds of input and knowing when a model is
            guessing, are ones I still work on.
          </p>
        </Prose>
      </section>
    </div>
  )
}
