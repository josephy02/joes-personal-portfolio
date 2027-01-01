// Site content. Edit here to update experience, projects, skills, or posts.

export const links = {
  email: "josephyared0@gmail.com",
  github: "https://github.com/josephy02",
  linkedin: "https://linkedin.com/in/josephyared",
  substack: "https://josephyared.substack.com",
}

export const about =
  "I'm an AI engineer at T-Mobile, where I work on IntentCX, the customer experience platform we're building with OpenAI. Most of my time goes into speech-to-speech customer service and the AI inside the T-Life app. Before that, I worked on memory analysis for AI models at SK hynix, founded a startup that turned cooking videos into personalized recipes, and did computer vision research at the University of Washington. I like building agentic systems, and I care about whether they hold up once real people use them."

export const experiences = [
  {
    slug: "t-mobile",
    status: "Ongoing",
    title: "AI Engineer",
    company: "T-Mobile",
    location: "Bellevue, WA",
    period: "Sept 2025 – Present",
    skills: ["Python", "AI Agents", "RAG"],
  },
  {
    slug: "sk-hynix",
    status: "Shipped 2025",
    title: "AI/ML Engineer (Contract)",
    company: "SK hynix",
    location: "San Jose, CA",
    period: "May 2025 – Sept 2025",
    skills: ["C++", "Python", "SQLite", "LLMs", "AI Inference", "R&D"],
  },
  {
    slug: "stealth-startup",
    status: "Founded 2024",
    title: "Founder",
    company: "Stealth Startup",
    location: "Seattle, WA",
    period: "Oct 2024 – May 2025",
    skills: ["LangChain", "Vector Databases", "AI Agents", "LLMs"],
  },
  {
    slug: "university-of-washington",
    status: "Research 2024",
    title: "Computer Vision Research Engineer",
    company: "University of Washington",
    location: "Seattle, WA",
    period: "Jan 2024 – Dec 2024",
    skills: ["Computer Vision", "Image Segmentation", "PyTorch", "Data Pipelines"],
  },
]

export const skills = [
  { name: "Programming Languages", technologies: ["Python", "TypeScript", "Java", "Go", "C++"] },
  { name: "Machine Learning", technologies: ["PyTorch", "TensorFlow", "Scikit-learn", "Keras", "Hugging Face"] },
  {
    name: "Computer Vision",
    technologies: ["OpenCV", "YOLO", "Vision Language Models", "Image Segmentation", "Object Detection"],
  },
  { name: "AI & LLMs", technologies: ["LangChain", "LlamaIndex", "OpenAI API", "Prompt Engineering", "RAG"] },
  { name: "Data & Databases", technologies: ["SQL", "PostgreSQL", "MongoDB", "Redis", "Vector DBs"] },
  { name: "DevOps & Infrastructure", technologies: ["Docker", "Kubernetes", "AWS", "CI/CD", "Terraform"] },
]

export const projects = [
  {
    slug: "vetted",
    name: "Vetted",
    status: "2026",
    description: "Checks that a vendor is real, and what independent sources say about it.",
    tags: ["TypeScript", "Next.js", "Exa", "Claude"],
    links: [
      { label: "Try the demo", href: "https://vetted-gold-pi.vercel.app/?demo=cached" },
      { label: "Source code", href: `${links.github}/vetted` },
    ],
  },
  {
    slug: "hardperf",
    name: "HardPerf",
    status: "2025",
    description: "Estimates whether a model will fit in GPU memory before you train it.",
    tags: ["Python"],
    links: [{ label: "Source code", href: `${links.github}/HardPerf` }],
  },
]

export const posts = [
  {
    title: "The Weight of Becoming",
    subtitle: "Notes on suffering, purpose, faith, love, and the quiet war within yourself.",
    date: "May 2026",
    href: `${links.substack}/p/the-weight-of-becoming`,
  },
]
