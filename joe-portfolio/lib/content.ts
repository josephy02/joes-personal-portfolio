// Site content. Edit here to update experience, projects, skills, or posts.

export const links = {
  email: "josephyared0@gmail.com",
  phone: "206-218-4825",
  github: "https://github.com/josephy02",
  linkedin: "https://linkedin.com/in/josephyared",
  substack: "https://josephyared.substack.com",
}

export const about =
  "I'm an AI Engineer at T-Mobile, building direct-to-consumer AI experiences within the IntentCX team. My work centers on creating intelligent, production-ready systems that make every customer interaction more natural, personal, and efficient. I'm driven by the belief that artificial intelligence can meaningfully enhance how people connect with technology. From designing conversational agents to deploying multimodal models at scale, I focus on turning cutting-edge AI into intuitive, impactful products that truly serve people. My goal is not just to push the boundaries of what's possible—but to make those innovations accessible, reliable, and human-centered."

export const experiences = [
  {
    slug: "t-mobile",
    status: "Ongoing",
    art: "linear-gradient(135deg, #E7A3C6 0%, #D24C8F 45%, #9C1F5E 100%)",
    title: "AI Engineer",
    company: "T-Mobile",
    location: "Bellevue, WA",
    period: "Sept 2025 – Present",
    skills: ["Python", "AI Agents", "RAG"],
  },
  {
    slug: "sk-hynix",
    status: "Shipped 2025",
    art: "linear-gradient(160deg, #EDB57A 0%, #D9773A 50%, #9C83C9 100%)",
    title: "AI/ML Engineer (Contract)",
    company: "SK hynix",
    location: "San Jose, CA",
    period: "May 2025 – Sept 2025",
    skills: ["C++", "Python", "SQLite", "LLMs", "AI Inference", "R&D"],
  },
  {
    slug: "stealth-startup",
    status: "Founded 2024",
    art: "linear-gradient(150deg, #9CC4B8 0%, #4E8D7D 55%, #24504A 100%)",
    title: "Founder",
    company: "Stealth Startup",
    location: "Seattle, WA",
    period: "Oct 2024 – May 2025",
    skills: ["LangChain", "Vector Databases", "AI Agents", "LLMs"],
  },
  {
    slug: "university-of-washington",
    status: "Research 2024",
    art: "linear-gradient(140deg, #B9ABE3 0%, #7B67C2 55%, #3F2F7E 100%)",
    title: "Computer Vision Researcher Engineer",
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
    art: "linear-gradient(150deg, #B8B6F2 0%, #6462D6 50%, #2C2A78 100%)",
    description: "Checks that a vendor is real, and what independent sources say about it.",
    tags: ["TypeScript", "Next.js", "Exa", "Claude"],
  },
]

// Empty slots shown after the projects above. Lower this as projects are added.
export const projectPlaceholders = 3

export const posts = [
  {
    title: "The Weight of Becoming",
    subtitle: "Notes on suffering, purpose, faith, love, and the quiet war within yourself.",
    date: "May 2026",
    href: `${links.substack}/p/the-weight-of-becoming`,
  },
]

export type Experience = (typeof experiences)[number]
export type Project = (typeof projects)[number]

export function findWork(slug: string) {
  const experience = experiences.find((e) => e.slug === slug)
  if (experience) return { kind: "experience" as const, item: experience }
  const project = projects.find((p) => p.slug === slug)
  if (project) return { kind: "project" as const, item: project }
  return null
}
