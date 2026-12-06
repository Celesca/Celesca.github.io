# Celesca.github.io — Portfolio Redesign (Design)

Date: 2026-12-06 · Owner: Sawit "Folk" Koseeyaumporn · Status: draft for approval

## 1. Intent

Replace the old hand-written HTML/CSS/JS site at `https://celesca.github.io` with a modern Next.js portfolio + Thai blog.

**Why:** the current site is years out of date and doesn't reflect who Folk is now — AI Engineer at SCB, Super AI Engineer SS5 Gold Medalist, published researcher, startup CTO, and an active tech evangelist / lecturer.

**Audiences (in priority order):**
1. **Recruiters** — must grasp "AI Engineer @ SCB, Gold Medal Super AI, 2 papers, 20+ hackathon wins" within ~10 seconds of landing, and find experience, projects, resume and contact without hunting.
2. **Thai developer community** — readers of Folk's evangelist content; they come for the blog.

**Success:** a recruiter skims the home page and leaves with the headline facts + a way to contact; Folk can publish a Thai blog post by adding one Markdown file and pushing.

## 2. Goals / Non-goals / Anti-goals

**Goals**
- Single-page home with scroll-driven storytelling over a starry purple night sky.
- Blog (`/blog`, `/blog/[slug]`) with posts written in Thai as MDX files in the repo.
- All content (experience, awards, projects, talks) lives in typed data files, not hard-coded in JSX.
- Static deploy to GitHub Pages via GitHub Actions.

**Non-goals**
- No CMS, database, comments, analytics backend, or server runtime.
- No i18n/language switch. Site chrome is **English**; blog posts are **Thai**.
- No Remotion in v1 (may be added later as one contained "constellation" section — option 2 from brainstorming).

**Anti-goals (failure even if it "works")**
- Animation that hides or delays the headline facts — recruiters must not wait through an intro.
- Janky scroll on mid-range phones / laptops; motion sickness for reduced-motion users.
- A wall of 60 competitions with no hierarchy.
- Thai text rendering badly (wrong font, broken line-height, clipped vowels/tone marks).

## 3. Constraints

- Hosting: GitHub Pages user site (`Celesca/Celesca.github.io`) → served at domain root, so **no `basePath`**.
- Next.js `output: 'export'` → no API routes, no runtime server, no `next/image` optimization (use `unoptimized: true`).
- Deployment: force-push the new codebase over the old one. Old site preserved as git tag `legacy-v1` (created locally; push the tag before the force-push). Old repo default branch currently checked out: `develop`.
- **Manual step for Folk:** repo Settings → Pages → Source = "GitHub Actions" (no `gh` CLI on this machine).
- Must respect `prefers-reduced-motion`.

## 4. Approaches considered

| Option | What | Trade-off |
|---|---|---|
| **1. Next.js + GSAP ScrollTrigger + Lenis + WebGL starfield** ✅ chosen | Static Next.js, MDX blog, scroll-linked animation, one canvas starfield layer | Modern, performant, scroll-reactive. No Remotion. |
| 2. Option 1 + one Remotion Player section scrubbed by scroll | Constellation timeline drawn by a Remotion composition | Unusual effect; heavier bundle and a second animation system for one section. Deferred. |
| 3. Astro + islands | Content-first framework | Lightest and great for blogs, but Folk asked for Next.js and already works in it. |

**Picked: Option 1** (Folk, 2026-12-06).

## 5. Decided by Folk

- Framework: Next.js (option 1).
- Theme: stars + purple night sky; modern scroll effects.
- Primary audience: recruiters; secondary: Folk as tech evangelist.
- Blog on the site; posts in Thai.
- Replace old repo wholesale with a force-push.
- Data source: GitHub profile README + repos + LinkedIn.

## 6. Design

### 6.1 Stack (builder's calls, stated)
- Next.js (App Router, latest stable) + TypeScript + Tailwind CSS.
- `gsap` + `ScrollTrigger` for scroll timelines/pinning; `lenis` for smooth scroll (disabled under reduced motion).
- Starfield: `three` via `@react-three/fiber` (or a hand-rolled WebGL/canvas shader if bundle is too heavy — builder decides, budget below).
- Blog: MDX files in `content/blog/*.mdx`, frontmatter parsed with `gray-matter`, rendered with `next-mdx-remote` (RSC) or `@next/mdx`; code blocks via `rehype-pretty-code` (Shiki).
- Fonts via `next/font`: English display + body, plus **IBM Plex Sans Thai** (or Noto Sans Thai) for Thai content. Exact Latin pairing chosen during visual design (impeccable skill), avoiding generic defaults.

### 6.2 Visual direction
- **Sky:** near-black indigo base (`~#0A0618`) blending into violet nebula gradients (`~#2B1260` → `~#6A3DF0`), soft magenta haze near the horizon.
- **Stars:** 3 depth layers with parallax tied to scroll; subtle twinkle; occasional shooting star. Density reduced on mobile.
- **Accents:** star-white text (`~#F3EEFF`), lavender secondary (`~#B9A6FF`), **gold (`~#F4C66B`) reserved for medals/wins** so achievements pop.
- **Surfaces:** glassy cards with low-opacity violet fill + 1px light border; no heavy drop shadows.
- Final tokens set during build with the impeccable skill.

### 6.3 Home page sections (scroll order)

```
 ✦ Hero        Name · "AI Engineer @ SCB · Tech Evangelist" · CTA: Resume / Contact
               Facts visible on first paint; stars drift in behind, never block.
 ✦ Highlights  Count-up stats: 🥇 Super AI SS5 Gold · 2 papers · 20+ wins · 186 repos
 ✦ Experience  Pinned vertical timeline; each role "lights up" as a star while scrolling
 ✦ Projects    ~6 featured cards, horizontal scroll-pinned gallery on desktop, stack on mobile
 ✦ Research    JCSSE2026 MANJU · IBDAP2026 Yeeping ECO (links)
 ✦ Speaking    Talks, lectures, community roles (evangelist proof)
 ✦ Awards      Featured top ~8 in gold; "show all" expands full filterable list by year
 ✦ Blog        Latest 3 Thai posts → /blog
 ✦ Contact     Email · LinkedIn · GitHub · X · Resume PDF
```

Nav: minimal sticky top bar with section links + Blog; becomes compact on scroll.

### 6.4 Blog
- `/blog` — list (title, date, Thai excerpt, tags, reading time).
- `/blog/[slug]` — article, generated via `generateStaticParams`.
- Frontmatter: `title, date, description, tags[], cover?, draft?` (drafts excluded from build).
- Thai typography: line-height ≥ 1.8 for body, no letter-spacing on Thai, max ~70ch.
- `/rss.xml` generated at build time.
- Ship with one sample Thai post so the pipeline is proven.

### 6.5 Content data (`src/data/*.ts`, typed)
- `profile.ts` — name, title, tagline, links, email, photo, resume path.
- `experience.ts` — professional roles + startup roles (from profile README):
  - AI Engineer, SCB Digital & AI (Jun 2026 – Present)
  - ML Engineer Intern, SCB (Jan – May 2026)
  - Tech Consultant, Borntodev (Mar – Jul 2026)
  - AI Engineer Intern, SCG (Mar – Oct 2025)
  - Junior Developer (PT), Deep Capital · AI Engineer (PT), SCB Tech Hub · Market Research Intern, SEA Bridge
  - Startups: AI Evangelist & Lecturer @ Eduvice (Jul 2026 –), Co-founder & CTO @ Limitless Tech Corp., CTO @ Damy, Director of Technology @ Oneput (Nov 2025 – 2026), CEO @ Antiscamplus, CEO @ LONG
- `awards.ts` — full list with `{title, org, date, rank, featured}`; ~8 featured.
- `projects.ts` — curated featured projects (draft: MANJU, PSAT/Ruam Suk, VALZ (cmkl-hack), Fraud detection (SCB), Viora, Yeeping/DAMZ) with repo links, stack tags, one-line outcome.
- `research.ts` — two papers with links.
- `talks.ts` — speaking/community items from README.
- Education: CPE KMUTT (RC), academic medals/scholarships.

### 6.6 Motion & performance rules
- Hero text is server-rendered and visible without JS.
- All ScrollTrigger animations are progressive enhancement; under reduced motion: no Lenis, no pinning, no parallax, static starfield.
- Starfield pauses when tab hidden; DPR capped at 1.5; target 60fps on a mid laptop.
- JS budget target: home page < ~250KB gzipped.
- Lighthouse targets: Performance ≥ 85 mobile, Accessibility ≥ 95.

### 6.7 Repo & deploy
- Fresh project replaces everything in the repo (old files removed; old site retrievable via `legacy-v1` tag).
- GitHub Actions workflow: install → build (static export to `out/`) → `actions/upload-pages-artifact` → `actions/deploy-pages`, on push to `main`.
- Add `public/.nojekyll`.
- README with "how to write a post" instructions.

## 7. Left to the builder
- Exact Latin font pairing and final color tokens (via impeccable skill).
- R3F vs custom WebGL for starfield, within the bundle budget.
- Animation choreography details per section.
- Component structure and file layout.

## 8. Calls made by Claude (check these)
- Deploy branch: new site pushed to `main`; Pages deploys from Actions on `main`. (`develop` was checked out locally; it will be left alone or deleted per Folk.)
- Featured projects list in 6.5 is a draft based on repo stars/recency.
- ~8 featured awards: Super AI SS5 Gold, YES 2025 (Mitr Phol) Winner, BDI 2025 Winner, FICS 2025 (NUS) Winner, CMKL x AIFT VLM Winner, DENSO SmartSafe Winner, AI Thailand Hackathon 2025 2nd Runner-up, CAI Camp Gen 7 1st Runner-up.
- Public email shown on site = the one already public in the GitHub profile README.
- Count "20+ wins" is computed from `awards.ts` at build, not hard-coded.

## 9. Open inputs from Folk
1. **Role descriptions** — the README has titles and dates only. Recruiters need 1–2 lines of impact per role. Source: LinkedIn PDF export / paste, or Claude drafts from repo evidence for Folk to correct.
2. **Resume PDF + photo** — is there a current resume PDF, and which photo (old repo has `image/Sawit.jpg`, `image/Sawit2.jpg`)?
