/**
 * Single source of truth for all portfolio content.
 * Edit text here — components read from this file.
 * Source: Ahmed_Hassan_CV2026.docx
 */

export const profile = {
  name: "Ahmed Hassan",
  initials: "AH",
  role: "AI Developer",
  tagline:
    "I help service businesses turn their websites into smart customer assistants that attract customers, answer their questions instantly, and save their team’s time.",
  cv: "/cv/Ahmed-Hassan-CV.pdf",
  // ID number is redacted in this web copy
  rctwsCertificate: "/cv/RCTWS-Certificate-Ahmed-Hassan.pdf",
  summary:
    "Computer Science graduate from Nile University building AI-powered products end to end — from model integration and APIs to Docker and cloud deployment.",
  location: "Egypt",
  email: "ahmed.gaffarabuzaid@gmail.com",
  phone: "+20 101 528 0123", // display
  phoneE164: "+201015280123", // tel: links
  whatsapp: "https://wa.me/201015280123",
  links: {
    linkedin: "https://www.linkedin.com/in/ahmed-hassan-gaffar",
    github: "https://github.com/AhmedGaffarr",
    upwork: "https://www.upwork.com/freelancers/~0151261d1026747108",
    mostaql: "https://mostaql.com/u/AhmedHGaffar",
  },
} as const;

export type Project = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  context: string;
  year: string;
  status?: string;
  stack: string[];
  highlights: string[];
  links?: { live?: string; repo?: string };
};

export const projects: Project[] = [
  {
    slug: "nilometer",
    name: "Nilometer",
    headline: "Academic answers, made instantly accessible.",
    summary:
      "A RAG-powered academic assistant that answers FAQ, prerequisite, credit-hour and academic-plan questions for CS students across 3 degree tracks.",
    context: "Independent project",
    year: "2026",
    status: "Live · Private pre-launch",
    stack: ["Python", "FastAPI", "OpenAI API", "ChromaDB", "Docker", "Azure"],
    highlights: [
      "Combines semantic search (OpenAI embeddings + ChromaDB) with structured lookups for exact-accuracy calculations.",
      "Diagnosed and fixed a data-pipeline defect causing incorrect conditional credit-hour outputs.",
      "Added per-IP rate limiting and conversation feedback logging.",
      "Containerized with Docker and deployed to Azure Container Apps.",
    ],
  },
  {
    slug: "koravision",
    name: "KoraVision",
    headline: "Real-time AI football analysis.",
    summary:
      "An AI-powered football analysis platform with foul detection, offside, tactical analysis and expected-goals modules.",
    context: "Graduation project · Nile University · Team of 6",
    year: "2025–2026",
    stack: ["Python", "FastAPI", "OpenCV", "YOLO", "JSON/NDJSON", "Modal"],
    highlights: [
      "Integrated multiple AI services with the backend using FastAPI and JSON/NDJSON.",
      "Deployed and tested AI services on Modal, exposing model endpoints for system integration.",
    ],
  },
];

export const skills = [
  {
    group: "Applied AI",
    items: ["LLM integration", "RAG systems", "OpenAI API", "Embeddings", "ChromaDB"],
  },
  { group: "Computer Vision", items: ["YOLO", "OpenCV"] },
  { group: "Backend & APIs", items: ["Python", "FastAPI", "REST APIs", "JSON / NDJSON"] },
  { group: "Deployment & Cloud", items: ["Docker", "Microsoft Azure", "Modal"] },
  { group: "Data", items: ["SQL", "PostgreSQL", "Data pipelines"] },
];

export const experience = [
  {
    title: "AI & Data Science Track — Microsoft Data Engineer",
    org: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
    period: "Jul 2026 — Jan 2027 (expected)",
    location: "Egypt · Hybrid",
    points: [
      "Government-backed technical track covering Python, SQL, data pipelines, big data processing and Azure data engineering, ending with a capstone project.",
      "Completed Python fundamentals — OOP, file handling, data structures — now progressing into SQL & database management.",
    ],
  },
  {
    title: "Brand Activation & Sales Representative",
    org: "Benchmark Marketing Agency",
    period: "Jul 2025 — Oct 2025",
    location: "Egypt · Project-based",
    points: [
      "Represented Aslan Juice, Nescafé Gold and Powerade in consumer activation campaigns.",
      "Supported four Opel promotional events and contributed to the sale of 15+ vehicles in a four-week campaign.",
      "Worked high-profile venues including the North Coast, El Gouna Film Festival and the Giza Pyramids.",
    ],
  },
];

export const education = {
  school: "Nile University",
  degree: "B.Sc. Computer Science — Big Data Track",
  period: "2022 — 2026",
  coursework: [
    "Machine Learning",
    "Data Mining",
    "Big Data",
    "Database Systems",
    "Computer Networks",
    "Operating Systems",
    "Software Engineering",
  ],
};
