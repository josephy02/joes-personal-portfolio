import Image from "next/image"
import { Caption, Ext, Prose } from "./parts"

const scores = [
  { label: "Large grains", value: 53.2 },
  { label: "Medium grains", value: 23.3 },
  { label: "Small grains", value: 3.8 },
]

export function UWArticle() {
  return (
    <div>
      <figure>
        <Image
          src="/images/uw-grains.png"
          alt="Segmentation map of a stainless steel sample, with each metal grain filled in a different color"
          width={493}
          height={331}
          priority
          className="h-auto w-full rounded-[3px]"
        />
        <Caption>
          Output from the model: a sample of 316L stainless steel, with each color marking one grain it found. From my published{" "}
          <Ext href="https://github.com/josephy02/Detectron2-Sample">notebook</Ext>.
        </Caption>
      </figure>

      <header className="mx-auto mt-14 max-w-[760px] text-center">
        <h1 className="text-balance font-serif text-[2.6rem] leading-[1.08] md:text-[3.75rem]">Measuring the grains in 3D-printed metal</h1>
        <p className="mt-6 text-dim">
          Joseph Yared, working with Ph.D. student Zachary Lewandowski
          <br />
          <Ext href="https://depts.washington.edu/infab/">Integrated Fabrication Lab</Ext>, University of Washington. PI: Prof. Corie L. Cobb
          <br />
          January to December 2024
        </p>
      </header>

      <div className="mx-auto mt-14 max-w-[680px]">
        <Prose>
          <p>
            <span className="text-ink">The lab.</span> The Integrated Fabrication Lab develops new ways to make and process materials, with
            the aim of improving energy materials and other complex systems. Its work covers 3D-printed batteries, new fabrication tools,
            and machine learning for analyzing materials.
          </p>
          <p>
            <span className="text-ink">The project.</span> I joined Zachary&apos;s research on alloys for metal 3D printing. In laser powder
            bed fusion, a laser melts thin layers of metal powder, one on top of another, until there&apos;s a solid part. It can make
            shapes that other methods can&apos;t. The catch is that the metal melts and cools extremely fast, so it doesn&apos;t end up with the
            same internal structure as ordinary cast or rolled metal, and engineers can&apos;t yet fully predict how it will behave.
          </p>
          <p>
            The larger goal is to connect three things: what the alloy is made of, how it was printed, and the structure that results. If
            you understand those links, you can design metals that are stronger and less likely to have flaws.
          </p>
          <p>
            <span className="text-ink">Why grains.</span> Metal is made of small crystals called grains, and the boundaries between them help
            stop it from deforming. In general, smaller grains make stronger metal. So the size and spread of grains is one of the first
            things you want to know about a sample. Finding out means polishing it, etching it, photographing it under a microscope and
            tracing the outlines. By hand, for hundreds of grains per image, that&apos;s slow, and two people won&apos;t trace them the same way.
          </p>
        </Prose>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1000px] gap-10 border-y border-line py-10 md:grid-cols-3">
        {[
          ["1. Label", "Trace grains by hand, then convert the outlines into masks the model can learn from. Flip images and shift their contrast to create variations."],
          ["2. Train", "Start from a Panoptic FPN model already trained on everyday photos, using Meta's Detectron2 library, and retrain it to recognize one thing: a grain."],
          ["3. Measure", "Run it on a new image, turn each grain into an outline, calculate properties such as size, and export a table for analysis."],
        ].map(([t, d]) => (
          <div key={t}>
            <h2 className="font-serif text-2xl">{t}</h2>
            <p className="mt-3 text-dim">{d}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-[680px]">
        <Prose>
          <p>
            <span className="text-ink">Why this kind of model.</span> Some segmentation models label each pixel by type. That would tell us
            “this is all steel,” which we knew. We needed every grain kept separate from its neighbors, even when they touch on all sides
            and look almost identical. Panoptic segmentation handles both, and would let us add other classes later, such as pores.
          </p>
          <p>
            <span className="text-ink">What we had to work with.</span> The run in the notebook was trained on 7 images. That sounds
            impossibly few, but they contained 639 hand-labeled grains, and the model had already learned general shapes and edges from a
            much larger set of photos. Training took about an hour and a half on one machine.
          </p>
          <p>
            <span className="text-ink">Results.</span> The picture at the top looks convincing. The scores were more sobering. Overall
            average precision was about 12 out of 100, while the same architecture gets roughly 34 on the standard benchmark of everyday
            photos. Splitting the score by size shows where it struggled:
          </p>
        </Prose>

        <figure className="my-10">
          <div className="space-y-4">
            {scores.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-sm">
                  <span>{s.label}</span>
                  <span>{s.value}</span>
                </div>
                <div className="mt-1.5 h-3 bg-soft">
                  <div className="h-full bg-[#4B2E83] dark:bg-[#9b82cf]" style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <Caption>Average precision for grain outlines, out of 100, by grain size in the image.</Caption>
        </figure>

        <Prose>
          <p>
            It was reasonable at large grains and missed most of the small ones. That matters more than the average suggests, because
            losing the small grains makes the metal look coarser than it is, and skews the very measurement we wanted.
          </p>
          <p>
            <span className="text-ink">A problem with the score itself.</span> The standard scoring tool counts only the 100 most confident
            detections in an image. That&apos;s plenty for street scenes, but the sample above has more than 200 grains. Correct grains past
            the limit don&apos;t count, so the score probably understates the model. A metric built for one field doesn&apos;t always suit another.
          </p>
          <p>
            <span className="text-ink">What held it back.</span> Mostly data. Adding flipped and adjusted copies gave about the same results
            as the smaller set, since a mirrored image has no new grains in it. Some images were also too poor in quality to learn from. By
            the time I presented the work in October 2024, the priorities were a proper image database, a class for pores, and testing
            other architectures.
          </p>
          <p>
            <span className="text-ink">What it was good for.</span> The full path worked, from a raw microscope image to a table of
            measurements. That gives the lab something to improve one part at a time, and shows clearly that the next gain should come from
            more labeled images.
          </p>
        </Prose>

        <p className="mt-14 border-t border-line pt-6 text-sm leading-loose text-dim">
          Further reading: <Ext href="https://depts.washington.edu/infab/research/">the lab&apos;s research</Ext>,{" "}
          <Ext href="https://arxiv.org/abs/1901.02446">Panoptic Feature Pyramid Networks</Ext>,{" "}
          <Ext href="https://doi.org/10.1016/j.matdes.2020.108481">porosity and microstructure in printed 316L steel</Ext>
        </p>
      </div>
    </div>
  )
}
