// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Diwakar S',
  role: 'B.E. CSE student at SVCE · Full stack, cloud and applied AI',
  location: 'Sriperumbudur',
  timezone: 'Asia/Kolkata',
  // TODO: put your real address here — the mail buttons use it.
  email: 'you@example.com',
  available: true,
  intro:
    'Second-year computer science student at SVCE. I build small things end to end — a model server, a chat interface, the tests behind both — and I am looking for internships where that is useful.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/diwa-void' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/diwacse/' },
  ],
  marquee: ['Full stack', 'Cloud computing', 'DevOps', 'AI & ML', 'Python', 'JavaScript', 'Linux'],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'tesseract',
    title: 'TESSERACT',
    client: 'Personal project',
    category: 'AI chat app',
    year: '2026',
    // TODO: a screenshot of the running app would be better than this placeholder.
    cover: '/images/nocturne.jpg',
    tint: '#d8d4e4',
    summary:
      'A chat app that runs its own open models instead of renting someone else’s: SmolVLM2 and Qwen on a free Colab GPU, behind a plain-JavaScript front end I wrote from scratch.',
    role: ['Front end', 'Python backend', 'Model serving', 'Testing'],
    deliverables: [
      'Single-page chat UI',
      'FastAPI model server',
      'Automatic web search with sources',
      'Optional Firebase sync',
      'Unit tests, front and back',
    ],
    link: 'https://github.com/diwa-void/TESSERACT',
    body: [
      'A chat app that runs its own models, on hardware that costs nothing.',
      'The interface is one page of HTML, CSS and JavaScript — no framework, no bundler, self-hosted fonts. PDFs and DOCX files are parsed in the browser with pdf.js and mammoth, so the document itself never leaves the machine; only the excerpts worth sending go to the model.',
      'On the other side, a single Python file pasted into a Colab cell installs what is missing, loads SmolVLM2-2.2B-Instruct for images and Qwen2.5-3B for text, serves both with FastAPI and opens a Cloudflare tunnel the UI connects to. Answers stream, questions that look time-sensitive trigger a search first and come back with source chips, and attachments stay on the composer for follow-up questions. Chats sync across devices through Firebase under rules that refuse to store a password. The server helpers and the sync logic both have unit tests that run without a GPU or a Firebase project.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Python and APIs',
    body: 'FastAPI services, small command-line tools, and the glue between a model and a screen. Written so that I can read them again in six months.',
  },
  {
    title: 'Web interfaces',
    body: 'Plain HTML, CSS and JavaScript, or React when it earns its place. Streaming answers, file handling, keyboard-first details.',
  },
  {
    title: 'Applied AI',
    body: 'Running open models on modest hardware: prompt budgets, vision input, and grounding answers in search results rather than letting them guess.',
  },
  {
    title: 'Testing and shipping',
    body: 'Unit tests for the parts that fail silently, and deployment on free tiers — Colab, Cloudflare, Firebase — so a project can be used the day it is written.',
  },
]

export const experience = [
  {
    period: '2025 to 2029',
    title: 'B.E. Computer Science and Engineering',
    detail: 'Sri Venkateswara College of Engineering, Sriperumbudur',
  },
  {
    period: '2026 to now',
    title: 'TESSERACT, personal project',
    detail: 'Self-hosted AI chat: Colab-hosted models, Cloudflare tunnel, Firebase sync',
  },
  {
    period: '2025 to now',
    title: 'Google Developer Program',
    detail: 'Member since 2025; Google Developers Group on campus',
  },
]
