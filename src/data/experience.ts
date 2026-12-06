import type { Role } from "./types";

// Source: LinkedIn export (public/resume.pdf) — wording/dates win; GitHub profile README fills gaps.
export const experience: Role[] = [
  // ── Work ──────────────────────────────────────────────
  {
    org: "SCB – Siam Commercial Bank", title: "Professional, AI Engineer", kind: "work",
    start: "2026-06", end: null, location: "Bangkok",
    summary: "AI Engineer in Credit Risk Data Analytics, Data & AI.",
  },
  {
    org: "SCB – Siam Commercial Bank", title: "Machine Learning Engineer", kind: "work",
    start: "2026-01", end: "2026-05", location: "Bangkok",
    summary: "Co-operative internship building data pipelines and AI tooling for engineering teams.",
    bullets: [
      "Built and ran daily Databricks jobs with PySpark and Delta Tables for large-scale, high-performance data pipelines.",
      "Architected an AI agent that scans repositories for outdated dependencies and performs intelligent updates to improve security and code health.",
      "Added automated code scans and build stages to Jenkins CI/CD for higher code quality and deployment stability.",
    ],
  },
  {
    org: "BorntoDev", title: "Tech Consultant", kind: "work",
    start: "2026-03", end: "2026-07",
    summary: "Technology consulting for Thailand's developer-education platform.",
  },
  {
    org: "SCB Tech Hub", title: "AI Engineer (Part-time)", kind: "work",
    start: "2025-11", end: "2026-01", location: "Bangkok",
    summary: "TCOE Quality Assurance team.",
    bullets: [
      "Implemented a chatbot and data pipeline to strengthen the quality-assurance process.",
      "Integrated frontend and backend systems with the chatbot and pipeline end-to-end.",
    ],
  },
  {
    org: "DeepCapital", title: "Junior Developer", kind: "work",
    start: "2025-08", end: "2026-03",
    summary: "Full-stack and AI engineering.",
    bullets: [
      "Engineered MANJU, a full-stack multi-agent voice chatbot combining ASR, TTS and RAG — later a Super AI SS5 Gold Medal project.",
      "Built pixel-perfect React, TypeScript and Tailwind CSS interfaces from Figma designs.",
    ],
  },
  {
    org: "SCG", title: "AI Engineer", kind: "work",
    start: "2025-03", end: "2025-10", location: "Bangkok",
    summary: "IBE (Integrate Business Excellence) team.",
    bullets: [
      "Designed and shipped production-ready web apps for field operations across SCG departments.",
      "Translated real-world business requirements into scalable AI and digital solutions.",
      "Worked cross-functionally with engineers, analysts and field operators to validate deployed systems.",
    ],
  },
  {
    org: "SCB Tech Hub", title: "UX/UI Designer · Frontend Developer", kind: "work",
    start: "2025-02", end: "2025-04", location: "Bangkok",
    summary: "Corporate Solution & Development Support project.",
    bullets: [
      "Turned wireframes into responsive, accessible high-fidelity prototypes with React, TypeScript and Tailwind CSS.",
      "Iterated UI/UX with stakeholders through structured feedback cycles.",
    ],
  },

  // ── Startups ──────────────────────────────────────────
  {
    org: "Eduvice", title: "AI Evangelist & Lecturer", kind: "startup",
    start: "2026-07", end: null,
    summary: "Teaching and evangelising practical AI to learners and organisations.",
  },
  {
    org: "Limitless Tech Corp.", title: "Co-Founder & CTO", kind: "startup",
    start: "2026-01", end: null, // TODO(folk): confirm dates
    summary: "Leading technology and product engineering.",
  },
  {
    org: "Damy", title: "CTO", kind: "startup",
    start: "2026-08", end: null, // TODO(folk): confirm dates
    summary: "Leading the technical direction of the product.",
  },
  {
    org: "Oneput", title: "Director of Technology", kind: "startup",
    start: "2025-11", end: "2026-06",
    summary: "Owned technology strategy and engineering delivery.",
  },
  {
    org: "Antiscamplus", title: "CEO", kind: "startup",
    start: "2026-01", end: "2026-06", // TODO(folk): confirm dates
    summary: "Anti-scam technology venture.",
  },
  {
    org: "LONG (now WANDER)", title: "CEO", kind: "startup",
    start: "2026-05", end: "2026-09", // TODO(folk): confirm dates
    summary: "Travel-tech venture, continuing as WANDER.",
  },

  // ── Programs ──────────────────────────────────────────
  {
    org: "AI Association of Thailand (AIAT)", title: "Super AI Engineer Season 5 — Gold Medal", kind: "program",
    start: "2025-01", end: "2025-10",
    summary: "Thailand's national AI engineering program, completed through Level 3 with a Gold Medal.",
    bullets: [
      "Level 1: five AI hackathons across NLP, Computer Vision, Data Science, IoT and Signal Processing, plus a 24-hour all-domain final.",
      "Level 2: month-long on-site camp in Pathum Thani followed by online hackathons.",
      "Level 3: Gold Medal with MANJU, a real-time open-source multi-agent voice chatbot (with DeepCapital).",
    ],
  },
  {
    org: "SEA Bridge", title: "Market Researcher Intern · NextGen 1967 Fellow", kind: "program",
    start: "2025-06", end: "2025-08", location: "Bangkok",
    summary: "Co-designed solutions to Southeast Asian challenges with peers, professionals and regional policymakers.",
  },
  {
    org: "CP ALL", title: "AI Software Engineer (Creative AI Camp Gen 7)", kind: "program",
    start: "2024-08", end: "2024-10", location: "Bangkok",
    summary: "Computer-vision corporate project — 1st Runner-up.",
    bullets: [
      "Developed and deployed ML models for image analysis and optimised them for performance.",
      "Integrated AI solutions into business workflows with a cross-functional team.",
    ],
  },
  {
    org: "BorntoDev", title: "Back-end Developer (Dev Init #2)", kind: "program",
    start: "2024-03", end: "2024-06",
    summary: "Virtual internship; wrote blog posts sharing back-end development insights.",
  },
  {
    org: "BorntoDev", title: "Front-end Developer (Dev Init)", kind: "program",
    start: "2023-09", end: "2024-01", location: "Bangkok",
    summary: "Real-world projects with React and Next.js; published front-end articles on BorntoDev.",
  },

  // ── Teaching ──────────────────────────────────────────
  {
    org: "KMUTT", title: "Teaching Assistant — CPE231 Algorithms", kind: "teaching",
    start: "2025-01", end: "2025-05", location: "Bangkok",
    summary: "Helped students master algorithm design and write higher-quality Python.",
  },
  {
    org: "KMUTT", title: "Teaching Assistant — CPE112 Data Structures", kind: "teaching",
    start: "2024-08", end: "2024-12", location: "Bangkok",
    summary: "Guided Computer Engineering students through data structures and practical problem-solving.",
  },
];
