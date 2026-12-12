import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "manju", name: "MANJU", featured: true,
    tagline: "Multi-agent AI for natural, just-in-time understanding — a real-time open-source Thai voice chatbot.",
    stack: ["Python", "Go", "TypeScript", "ASR", "TTS", "RAG", "Multi-agent"],
    repo: "https://github.com/Celesca/MANJU",
    award: "Super AI SS5 Gold Medal · JCSSE 2026",
  },
  {
    slug: "psat", name: "Ruam Suk (PSAT)", featured: true,
    tagline: "A decentralized health application for Thailand.",
    stack: ["TypeScript", "Next.js"],
    repo: "https://github.com/Celesca/psat",
    award: "PSAT Health Hack — 2nd Runner-up",
  },
  {
    slug: "valz", name: "VALZ", featured: true,
    tagline: "Video-based AI for low-cost, zero-shot processing in smart manufacturing.",
    stack: ["Python", "Vision-Language Models"],
    repo: "https://github.com/Celesca/cmkl-hack",
    award: "Winner — CMKL x AIFT VLM Hackathon",
  },
  {
    slug: "fraud-detection", name: "Fraud Transaction Detection", featured: true,
    tagline: "Fraud detection with XGBoost — SCB co-operative internship ML engineering challenge.",
    stack: ["Python", "XGBoost", "Jupyter"],
    repo: "https://github.com/Celesca/fraud-transaction-detection",
  },
  {
    slug: "viora", name: "Viora", featured: true,
    tagline: "A local-first AI framework for on-demand Thai karaoke generation with syllable-level lyric sync.",
    stack: ["Python", "Audio AI"],
    repo: "https://github.com/Celesca/viora",
  },
  {
    slug: "damz", name: "DAMZ", featured: true,
    tagline: "Detection-Anything-Model: a zero-shot object detection API.",
    stack: ["Python", "Computer Vision", "FastAPI"],
    repo: "https://github.com/Celesca/DAMZ",
    award: "AI Thailand Hackathon 2025 — 2nd Runner-up",
  },
];
