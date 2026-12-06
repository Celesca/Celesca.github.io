# Product
<!-- impeccable:product-schema 1 -->

## Platform
web

## Users
- **Recruiters and hiring managers** (primary) — scanning candidates, usually on a laptop between other tabs. Job: in ~10 seconds, confirm who Folk is (AI Engineer @ SCB), what he has proven (Super AI Engineer SS5 Gold Medal, 2 published papers, 20+ hackathon wins), and how to reach him or grab the resume.
- **Thai developer community** — students and developers who know Folk as a tech evangelist, lecturer and speaker; they come for the Thai-language blog.

## Product Purpose
Personal portfolio and Thai blog for Sawit "Folk" Koseeyaumporn at celesca.github.io. Replaces an outdated hand-written HTML site. Success: a recruiter leaves with the headline facts and a way to contact; Folk publishes a post by adding one MDX file and pushing.

## Positioning
An AI engineer who is also an evangelist: unusually dense competitive record (national Gold Medal, dozens of hackathon podiums) plus real community work (lectures, tech talks, organizing). No one else can claim this exact record.

## Operating Context
Static site on GitHub Pages; content edited by Folk in `src/data/*.ts` and `content/blog/*.mdx`. Site chrome is English; blog posts are Thai.

## Capabilities and Constraints
- Next.js static export; no server, no CMS, no comments.
- Scroll-driven motion (GSAP ScrollTrigger + Lenis) and a WebGL starfield, all progressive enhancement; reduced-motion users get static content.
- Headline facts must be readable on first paint, never gated behind an intro animation.

## Brand Commitments
- Theme pinned by Folk: **stars and a purple night sky**, with modern scroll effects.
- Name: Sawit Koseeyaumporn, nickname Folk; handle Celesca.

## Evidence on Hand
- LinkedIn export: `public/resume.pdf`. Profile README: github.com/Celesca/Celesca.
- Typed content: `src/data/` (experience, awards, projects, research, talks, education).
- Photos: placeholders from the legacy site in `public/images/` (Folk will replace). No project screenshots yet — do not fabricate.
- No testimonials, metrics or employer logos approved for use.

## Product Principles
1. Facts before flourish — the record is the hero; motion serves it.
2. Hierarchy over volume — 40+ awards, but the top 8 lead.
3. Easy to keep alive — every update is a data or MDX edit.
4. Thai reads beautifully — the blog treats Thai typography as first-class.

## Accessibility & Inclusion
WCAG AA contrast; full keyboard access; respects `prefers-reduced-motion`; content available without JavaScript.
