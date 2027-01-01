import Image from "next/image"
import { Bars, Ext, Figure, Lead, Prose, Rows, Section, Sources } from "./parts"

const steps: [string, string][] = [
  [
    "Label",
    "Trace grains by hand, then convert the outlines into masks the model can learn from. Flip images and shift their contrast to create variations.",
  ],
  [
    "Train",
    "Start from a Panoptic FPN model already trained on everyday photos, using Meta's Detectron2 library, and retrain it to recognize one thing: a grain.",
  ],
  [
    "Measure",
    "Run it on a new image, turn each grain into an outline, calculate properties such as size, and export a table for analysis.",
  ],
]

const scores = [
  { label: "Large grains", width: 53.2, value: "53.2" },
  { label: "Medium grains", width: 23.3, value: "23.3" },
  { label: "Small grains", width: 3.8, value: "3.8" },
]

export function UWArticle() {
  return (
    <>
      <Prose>
        <Lead>
          The Integrated Fabrication Lab develops new ways to make and process materials, with the aim of improving energy materials and
          other complex systems. Its work covers 3D-printed batteries, new fabrication tools, and machine learning for analyzing materials.
        </Lead>
        <p>
          The <Ext href="https://depts.washington.edu/infab/">lab</Ext> is led by Prof. Corie L. Cobb. I joined Ph.D. student Zachary
          Lewandowski&apos;s research on alloys for metal 3D printing. In laser powder bed fusion, a laser melts thin layers of metal
          powder, one on top of another, until there&apos;s a solid part. It can make shapes that other methods can&apos;t. The catch is
          that the metal melts and cools extremely fast, so it doesn&apos;t end up with the same internal structure as ordinary cast or
          rolled metal, and engineers can&apos;t yet fully predict how it will behave.
        </p>
        <p>
          The larger goal is to connect three things: what the alloy is made of, how it was printed, and the structure that results. If you
          understand those links, you can design metals that are stronger and less likely to have flaws.
        </p>
      </Prose>

      <Section title="Why grains matter">
        <Prose>
          <p>
            Metal is made of small crystals called grains, and the boundaries between them help stop it from deforming. In general, smaller
            grains make stronger metal. So the size and spread of grains is one of the first things you want to know about a sample.
          </p>
          <p>
            Finding out means polishing it, etching it, photographing it under a microscope and tracing the outlines. By hand, for hundreds
            of grains per image, that&apos;s slow, and two people won&apos;t trace them the same way.
          </p>
        </Prose>
      </Section>

      <Section title="From a photo to measurements">
        <Prose>
          <p>The aim was to have a model do the tracing. There were three steps:</p>
        </Prose>
        <Rows numbered items={steps} />
        <Prose>
          <p>
            Some segmentation models label each pixel by type. That would tell us “this is all steel,” which we knew. We needed every grain
            kept separate from its neighbors, even when they touch on all sides and look almost identical. Panoptic segmentation handles
            both, and would let us add other classes later, such as pores.
          </p>
          <p>
            The run in the notebook I published was trained on 7 images. That sounds impossibly few, but they contained 639 hand-labeled
            grains, and the model had already learned general shapes and edges from a much larger set of photos. Training took about an hour
            and a half on one machine.
          </p>
        </Prose>
      </Section>

      <Section title="What the model found">
        <Figure
          caption={
            <>
              Output from the model: a sample of 316L stainless steel, with each color marking one grain it found. From my published{" "}
              <Ext href="https://github.com/josephy02/Detectron2-Sample">notebook</Ext>.
            </>
          }
        >
          <Image
            src="/images/uw-grains.png"
            alt="Segmentation map of a stainless steel sample, with each metal grain filled in a different color"
            width={493}
            height={331}
            className="h-auto w-full rounded-[3px]"
          />
        </Figure>
        <Prose>
          <p>
            The picture looks convincing. The scores were more sobering. Overall average precision was about 12 out of 100, while the same
            architecture gets roughly 34 on the standard benchmark of everyday photos. Splitting the score by size shows where it struggled:
          </p>
        </Prose>
        <Figure caption="Average precision for grain outlines, out of 100, by grain size in the image.">
          <Bars items={scores} color="#7A5CC0" />
        </Figure>
        <Prose>
          <p>
            It was reasonable at large grains and missed most of the small ones. That matters more than the average suggests, because losing
            the small grains makes the metal look coarser than it is, and skews the very measurement we wanted.
          </p>
        </Prose>
      </Section>

      <Section title="A problem with the score itself">
        <Prose>
          <p>
            The standard scoring tool counts only the 100 most confident detections in an image. That&apos;s plenty for street scenes, but
            the sample above has more than 200 grains. Correct grains past the limit don&apos;t count, so the score probably understates the
            model. A metric built for one field doesn&apos;t always suit another.
          </p>
        </Prose>
      </Section>

      <Section title="What held it back">
        <Prose>
          <p>
            Mostly data. Adding flipped and adjusted copies gave about the same results as the smaller set, since a mirrored image has no
            new grains in it. Some images were also too poor in quality to learn from. By the time I presented the work in October 2024, the
            priorities were a proper image database, a class for pores, and testing other architectures.
          </p>
          <p>
            Still, the full path worked, from a raw microscope image to a table of measurements. That gives the lab something to improve one
            part at a time, and shows clearly that the next gain should come from more labeled images.
          </p>
        </Prose>
      </Section>

      <Sources>
        <Ext href="https://depts.washington.edu/infab/research/">the lab&apos;s research</Ext>,{" "}
        <Ext href="https://arxiv.org/abs/1901.02446">Panoptic Feature Pyramid Networks</Ext>,{" "}
        <Ext href="https://doi.org/10.1016/j.matdes.2020.108481">porosity and microstructure in printed 316L steel</Ext>
      </Sources>
    </>
  )
}
