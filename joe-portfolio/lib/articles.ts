// Long-form write-ups for work and project pages, keyed by slug.
// A block is either a paragraph (string) or a figure.

export type Figure =
  | { type: "flow"; caption: string; rows: { label: string; steps: string[] }[] }
  | {
      type: "stack"
      caption: string
      unit: string
      segments: { label: string; value: number }[]
      limit: { label: string; value: number }
    }
  | { type: "image"; caption: string; src: string; alt: string; width: number; height: number }

export type Block = string | Figure

export type Article = {
  headline: string
  dek: string
  sections: { heading: string; body: Block[] }[]
  links?: { label: string; href: string }[]
}

export const articles: Record<string, Article> = {
  "t-mobile": {
    headline: "Customer service you can talk to",
    dek: "IntentCX is the customer experience platform T-Mobile is building with OpenAI. I work on speech-to-speech customer service and the AI inside the T-Life app.",
    sections: [
      {
        heading: "The best support call is the one nobody has to make",
        body: [
          "A few years ago, T-Mobile was taking around three million customer service calls a week. Mike Sievert, then the CEO, described every one of them as a failure to prevent the problem the customer was calling about. In 2024 the company set a goal of cutting those calls by 75%.",
          "You can't get there by answering the phone faster. You have to understand what someone needs, often before they've explained it well, and then actually resolve it.",
        ],
      },
      {
        heading: "Phone menus sort people. They don't understand them.",
        body: [
          "Traditional support automation works from a fixed list. Someone decides in advance which reasons a customer might have for calling, and which response goes with each one. If your problem is on the list, it works. If it's two problems at once, or you describe it in an unexpected way, you end up repeating “representative” into the phone.",
          "IntentCX starts from the other end. It works out the intent from what the customer says and what's happening on their account, then picks the next step from there. That is also where the name comes from.",
        ],
      },
      {
        heading: "Why speech-to-speech",
        body: [
          "Most voice assistants are three systems in a row: one turns speech into text, a language model writes a reply, and a third reads it aloud. Every handoff adds delay. The model in the middle also only sees a transcript, so it can't tell a relaxed “fine” from a frustrated one.",
          {
            type: "flow",
            caption: "The chained approach passes text between three models. Speech-to-speech keeps the audio in one.",
            rows: [
              { label: "Chained", steps: ["Customer speaks", "Speech to text", "Language model", "Text to speech", "Customer hears"] },
              { label: "Speech-to-speech", steps: ["Customer speaks", "One realtime model", "Customer hears"] },
            ],
          },
          "A speech-to-speech model takes audio in and gives audio back. Replies come sooner, and tone and pacing survive the trip. For someone who is already annoyed about their bill, that matters a lot.",
          "It has a cost. A chained system leaves a text record at every step, which makes it easier to inspect and debug. With a single model you have to earn that confidence in other ways, through evaluation, monitoring and tight control over what the model is allowed to do.",
        ],
      },
      {
        heading: "Sounding natural is the easy part",
        body: [
          "A general-purpose model can talk about phones all day. It can't know what your upgrade costs today, whether the color you want is in stock, or whether your account qualifies for a promotion. A confident wrong answer to any of those is worse than no answer.",
          "So much of the work sits around the model: giving it live account and pricing data, putting the right policy in front of it at the right moment, and testing the awkward conversations as carefully as the simple ones.",
        ],
      },
      {
        heading: "Inside T-Life",
        body: [
          "T-Life is T-Mobile's app, and it's where many customers meet this technology first. The voice assistant began rolling out for device upgrades in August 2025, just before I joined. You can ask it to compare phones or explain a promotion while the screen follows along.",
          "Pairing voice with a screen fixes a weakness each has alone. Speaking is the quickest way to ask a messy question, and a terrible way to hear six phone plans read out. In 2026 the assistant won the Webby People's Voice award for Best Use of AI Voice & Conversational Interface.",
          "This work is ongoing, so I've kept this page to what T-Mobile and OpenAI have shared publicly.",
        ],
      },
    ],
    links: [
      { label: "T-Mobile: announcing IntentCX", href: "https://www.t-mobile.com/news/business/t-mobile-launches-intentcx-with-openai" },
      { label: "Light Reading: the three million calls", href: "https://www.lightreading.com/ai-machine-learning/t-mobile-taps-openai-to-reduce-customer-churn" },
      { label: "OpenAI: how voice agents evolved", href: "https://developers.openai.com/api/training/gpt-live/2-evolution-of-voice-agents" },
      { label: "Jeff Simon, T-Mobile CIO: the Webby win", href: "https://www.linkedin.com/feed/update/urn:li:activity:7460453111074230274" },
    ],
  },

  "sk-hynix": {
    headline: "Will it fit? Finding out before the GPUs are running",
    dek: "At SK hynix I built tools to measure how AI workloads use hardware, and to predict when a training run will run out of memory before anyone pays for it.",
    sections: [
      {
        heading: "The expensive way to learn you're out of memory",
        body: [
          "Training a large model often starts with a guess. You choose a batch size, a sequence length and a number of GPUs, launch the job and wait. If the guess was wrong, it crashes with an out-of-memory error, and you change a setting and try again on hardware that bills by the hour.",
          "The question underneath is simple: will this model fit on these GPUs? I wanted to answer it with arithmetic instead of a failed run.",
        ],
      },
      {
        heading: "Why a memory company cares",
        body: [
          "SK hynix makes the high-bandwidth memory that sits beside the processor in AI accelerators. For years, chips have gained raw compute much faster than memory has gained speed. One study put it at roughly 3x every two years for compute, against 1.6x for memory bandwidth.",
          "The result is that expensive processors spend time waiting for data. To know where better memory helps, you first need to see which workloads are waiting, and on what.",
        ],
      },
      {
        heading: "First, measure",
        body: [
          "I started with a benchmarking suite that ran the same training and inference tests on NVIDIA GPUs and Apple's M-series chips. It recorded compute throughput, memory bandwidth and latency, and tested for less obvious costs such as memory fragmentation and framework overhead.",
          "Each run was saved to a database and written up as a report. One benchmark number says very little. A history of them shows whether a change helped or you just got a good run.",
        ],
      },
      {
        heading: "Then, predict",
        body: [
          "HardPerf is the other half. You describe the model, the hardware and how the work is split across GPUs, and it estimates the memory needed piece by piece, along with training time and the likely bottleneck.",
          {
            type: "stack",
            caption: "A 13-billion-parameter model at 16-bit precision, trained with Adam. It's over the limit of an 80 GB GPU before it has processed any data.",
            unit: "GB",
            segments: [
              { label: "Weights", value: 26 },
              { label: "Gradients", value: 26 },
              { label: "Optimizer", value: 52 },
            ],
            limit: { label: "One H100", value: 80 },
          },
          "People tend to size hardware by the model itself, and the model is the small part. Training also stores a gradient for every weight and, with a common optimizer like Adam, two more values on top. The memory for the data passing through comes after that, and with standard attention part of it grows with the square of the sequence length.",
          "Seeing the breakdown tells you what to fix. If the optimizer is the problem, split the model across GPUs. If long sequences are, a more efficient attention method will do more than extra hardware.",
        ],
      },
      {
        heading: "Where it stops",
        body: [
          "HardPerf gives estimates, and it's strongest on transformer training. It won't replace a real benchmark. It's meant to rule out the configurations that were never going to work, so the GPU time goes to the ones that might.",
        ],
      },
    ],
    links: [
      { label: "HardPerf on GitHub", href: "https://github.com/josephy02/HardPerf" },
      { label: "IEEE Micro: AI and Memory Wall", href: "https://dl.acm.org/doi/10.1109/MM.2024.3373763" },
    ],
  },

  "stealth-startup": {
    headline: "Turning cooking videos into recipes made for you",
    dek: "I founded a startup around a familiar problem: you save a recipe video, and never cook it. We used what's said and shown in the video to build a recipe, then shaped it around the person cooking.",
    sections: [
      {
        heading: "Saved, and never seen again",
        body: [
          "A lot of people now find recipes in short videos. They're great for making you hungry and awful to cook from. You pause with wet hands, scrub back to catch an ingredient, and guess how much “a bit of soy sauce” is.",
          "Recipe-saving apps showed that people badly want this fixed. I wanted to take the idea further in two directions: understand the whole video, and understand the person watching it.",
        ],
      },
      {
        heading: "The caption is only part of the recipe",
        body: [
          "If the creator typed out the full recipe, extracting it is easy. Often they didn't. The quantity is spoken, the technique is only shown, and the oven temperature flashes up as text for a second.",
          {
            type: "flow",
            caption: "Each signal carries something the others miss.",
            rows: [
              { label: "Audio", steps: ["What the cook says", "Amounts, timing, tips"] },
              { label: "Visuals", steps: ["What the cook does", "Ingredients, technique, doneness"] },
              { label: "Text", steps: ["Captions and overlays", "Names, temperatures"] },
              { label: "Together", steps: ["One structured recipe", "Adapted to you"] },
            ],
          },
          "That's why the product looked at audio and visuals together. When the cook says “add this” while holding a bottle of fish sauce, neither the transcript nor the frame is enough. You need both.",
        ],
      },
      {
        heading: "The same recipe shouldn't look the same to everyone",
        body: [
          "A recipe is written for nobody in particular. The person cooking might be vegetarian, feeding five, avoiding dairy, or working with one pan and no oven.",
          "The goal was a hyper-personalized experience, where the app learns those things and applies them without being asked each time. Behind it were AI agents with long-term memory, stored in a vector database so they could recall the preferences relevant to the dish at hand.",
        ],
      },
      {
        heading: "A made-up teaspoon is still made up",
        body: [
          "Language models like to fill gaps. In a recipe that's a real problem: an invented quantity can ruin dinner, and a missed allergen can do worse. A recipe that looks complete is also harder to question than one with an obvious hole in it.",
          "So I put a lot of the effort into evaluation, checking what the system produced against its source and treating invented detail as a failure even when it sounded plausible.",
        ],
      },
      {
        heading: "What stayed with me",
        body: [
          "I ran this until May 2025. Two ideas from it still shape how I work. Useful context is usually spread across sound, image and text, and personalization only counts if people can trust what it's built on.",
        ],
      },
    ],
  },

  "university-of-washington": {
    headline: "Teaching a model to read metal",
    dek: "In the Integrated Fabrication Lab at the University of Washington, led by Prof. Corie Cobb, I built a computer vision pipeline that turns microscope images of materials into measurements.",
    sections: [
      {
        heading: "The answer is in the picture, but someone has to count it",
        body: [
          "Look at a metal under a microscope and you'll see its microstructure: a patchwork of regions whose size and shape say a lot about how the material will behave. The field is called metallography, and it's useful for spotting cracks, checking quality and predicting performance.",
          "For battery research, it could mean faster design cycles, because you learn from each sample sooner. The catch is that someone has to outline and measure what's in each image, which is slow and hard to do the same way twice.",
        ],
      },
      {
        heading: "Labeling every pixel",
        body: [
          "There are two usual ways to have a model break up an image. One finds individual objects and separates them. The other labels every pixel by type but doesn't tell neighbors apart. Microstructure needs both: which material is this, and where does one region end and the next begin?",
          "Doing both at once is called panoptic segmentation. I used Panoptic FPN, a model that handles the two tasks with one shared backbone, through Meta's Detectron2 library. It came pre-trained, so we could fine-tune it on our images instead of starting from nothing.",
        ],
      },
      {
        heading: "From image to spreadsheet",
        body: [
          {
            type: "flow",
            caption: "The model is one step. Most of the work was on either side of it.",
            rows: [
              { label: "Prepare", steps: ["Annotate by hand", "Convert to masks", "Augment"] },
              { label: "Model", steps: ["Fine-tune", "Validate", "Adjust, repeat"] },
              { label: "Measure", steps: ["Segment new images", "Calculate grain size", "Export to CSV"] },
            ],
          },
          "A colorful overlay looks good in a presentation, but a materials researcher needs numbers. The last stage took each region the model found, calculated properties such as grain size, and exported them for analysis.",
        ],
      },
      {
        heading: "The model wasn't the bottleneck",
        body: [
          "By the time I presented the work in October 2024, the pipeline ran end to end, but accuracy was well behind what the same architecture reaches on large public datasets. The reason was data. Every training image had to be annotated by hand, so we had few of them, and some were too poor to learn from.",
          "We tried to stretch the set by flipping images and shifting their contrast. The results were about the same as with the smaller set. More copies of the same samples didn't teach the model anything new about the material.",
          "That changed the plan. Next on the list were a proper image database, new classes for features like pores, and other architectures, including vision transformers.",
        ],
      },
      {
        heading: "What I took from it",
        body: [
          "It's tempting to reach for a better model when results disappoint. Here the better question was what the model had been given to learn from, and I still ask that one first.",
        ],
      },
    ],
    links: [
      { label: "Detectron2 sample on GitHub", href: "https://github.com/josephy02/Detectron2-Sample" },
      { label: "Paper: Panoptic Feature Pyramid Networks", href: "https://arxiv.org/abs/1901.02446" },
    ],
  },

  vetted: {
    headline: "Is this vendor real, and who says so?",
    dek: "Vetted takes a US company name and returns a verified identity, any adverse news and a short risk memo, usually in under a minute. Every finding links to its source.",
    sections: [
      {
        heading: "Checking a vendor means ten open tabs",
        body: [
          "Before a company pays a new vendor, someone should check that it exists, that it isn't on a sanctions list and that it isn't in the middle of a lawsuit. In practice that means registry lookups, news searches and a judgment call written up in a document.",
          {
            type: "image",
            caption: "Only the company name is required.",
            src: "/images/vetted.png",
            alt: "The Vetted search form, with fields for company name, domain, city and state",
            width: 1640,
            height: 700,
          },
        ],
      },
      {
        heading: "Look things up first, then let the model write",
        body: [
          "The obvious build is to give a language model a search tool and ask for a report. I didn't, because then you can't be sure where a claim came from.",
          {
            type: "flow",
            caption: "The two lookups run in parallel. The model only sees what they return.",
            rows: [
              { label: "Identity", steps: ["Business registry", "Officers, status, OFAC check"] },
              { label: "News", steps: ["Three years of coverage", "Lawsuits, breaches, regulators"] },
              { label: "Memo", steps: ["Claude writes from those sources", "Untraceable findings dropped"] },
            ],
          },
          "Vetted collects the evidence first, using Exa for the web and Baselayer for registry records. Claude then writes the memo from that set alone. Afterwards, code removes any finding that doesn't match a real source.",
        ],
      },
      {
        heading: "A press release isn't evidence",
        body: [
          "Companies publish a lot about themselves, and in search results it can look just like reporting. Vetted labels each source by who controls it. A company's own site or a paid newswire shows what it claims, and only independent sources or the registry can back that up.",
          "The same care applies to silence. A young startup with little coverage is reported as having a limited record. It isn't called clean, and it isn't marked as risky just for being new.",
        ],
      },
      {
        heading: "What it doesn't do",
        body: [
          "It covers US companies only, and it doesn't approve anyone. The memo ends in a recommendation for a person to review. This is a first version, and it still needs persistent storage before a team could rely on it.",
        ],
      },
    ],
    links: [
      { label: "Try the demo", href: "https://vetted-gold-pi.vercel.app/?demo=cached" },
      { label: "Source code", href: "https://github.com/josephy02/vetted" },
    ],
  },
}
