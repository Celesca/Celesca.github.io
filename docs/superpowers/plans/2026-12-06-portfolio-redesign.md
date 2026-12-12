# Celesca Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the old static site with a Next.js static-export portfolio (starry purple sky, scroll-driven motion) plus a Thai MDX blog, deployed to GitHub Pages.

**Architecture:** Next.js App Router with `output: 'export'`. All portfolio content lives in typed `src/data/*.ts`; blog posts are `content/blog/*.mdx` read at build time by `src/lib/posts.ts`. Motion is progressive enhancement: server-rendered HTML carries all content; a client `MotionProvider` adds Lenis + GSAP ScrollTrigger, and a client `Starfield` canvas renders the sky.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS v4, gsap (+ScrollTrigger), lenis, three + @react-three/fiber, next-mdx-remote, gray-matter, rehype-pretty-code + shiki, Vitest + @testing-library/react, npm, Node 22.

**Spec:** `docs/superpowers/specs/2026-12-06-portfolio-redesign-design.md`

## Global Constraints

- Static export only: `output: 'export'`, `images.unoptimized: true`, `trailingSlash: true`, **no `basePath`** (user site at domain root).
- No API routes, server actions, middleware, or runtime data fetching.
- Site chrome in **English**; blog posts in **Thai**. Thai font: IBM Plex Sans Thai via `next/font/google`. Thai body `line-height ≥ 1.8`, `letter-spacing: 0`, max width ~70ch.
- Palette anchors (final tokens via impeccable in Task 4): base `#0A0618`, nebula `#2B1260 → #6A3DF0`, text `#F3EEFF`, secondary `#B9A6FF`, **gold `#F4C66B` used only for medals/wins**.
- `prefers-reduced-motion: reduce` → no Lenis, no pinning, no parallax, static starfield.
- Hero name/title/facts must be in the static HTML (visible without JS).
- Starfield: DPR capped at 1.5, pauses when `document.hidden`, fewer stars < 768px wide.
- Home JS budget target < ~250KB gzipped; Lighthouse mobile Perf ≥ 85, A11y ≥ 95.
- Images under `public/images/`, referenced only from `src/data` (Folk swaps files without touching components).
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Do not push or force-push until Task 8, and only after Folk confirms.

## Review Focus

1. **Thai reading time** — Thai has no spaces between words, so whitespace word counts make every post "1 min". Expect a sensible estimate → test in Task 3 (`readingTime` counts Thai characters).
2. **Bad post files** — a post missing `title`/`date`, an invalid date, or a non-ASCII filename (e.g. `สวัสดี.mdx`) should fail the build with a message naming the file, not crash obscurely or emit a broken URL → tests in Task 3.
3. **Reload on a deep link** — refreshing `/blog/hello-world/` on GitHub Pages must not 404 → `trailingSlash` + build-output test in Task 7.
4. **Reduced-motion / no-JS reader** — content must be fully visible with no animations and no JS → tests in Tasks 5 and 6.
5. **Phone user** — pinned horizontal Projects gallery must become a normal vertical stack below 768px and never trap scroll → check in Task 6.

---

## File Structure

```
.github/workflows/deploy.yml        Pages build + deploy
content/blog/*.mdx                  Thai posts (ASCII filename = slug)
public/.nojekyll
public/images/…                     photos (moved from old /image)
public/resume.pdf                   from Profile.pdf
src/app/layout.tsx                  fonts, <MotionProvider>, <Starfield>, <Nav>
src/app/page.tsx                    home: composes sections
src/app/globals.css                 Tailwind + design tokens
src/app/blog/page.tsx               post list
src/app/blog/[slug]/page.tsx        post page
src/app/rss.xml/route.ts            static RSS
src/data/types.ts                   content types
src/data/{profile,experience,awards,projects,research,talks,education}.ts
src/data/derive.ts                  pure helpers over data
src/lib/posts.ts                    MDX loading + validation
src/lib/reading-time.ts
src/components/ui/{Section,GlassCard,Badge}.tsx
src/components/motion/{MotionProvider,Starfield,useReducedMotion,Reveal}.tsx
src/components/sections/{Hero,Highlights,Experience,Projects,Research,Speaking,Awards,BlogTeaser,Contact}.tsx
src/components/Nav.tsx
tests/…                             Vitest specs mirroring src
```

---

### Task 1: Scaffold Next.js static-export app over the old site

**Files:**
- Delete: `index.html`, `script.js`, `style.css`, `image/` (after moving), keep `LICENSE`, `README.md` (rewritten in Task 8), `docs/`
- Move: `image/*` → `public/images/*`; `Profile.pdf` → `public/resume.pdf`
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `vitest.config.ts`, `tests/setup.ts`, `public/.nojekyll`, `.gitignore`
- Test: `tests/build-output.test.ts`

**Interfaces:**
- Produces: `npm run dev | build | test`; `npm run build` emits `out/`.

- [ ] **Step 1:** `git mv image public/images` (create `public/` first), `git mv Profile.pdf public/resume.pdf`, `git rm index.html script.js style.css`.
- [ ] **Step 2:** Scaffold in a temp dir with `npx create-next-app@latest tmp-app --ts --tailwind --app --src-dir --eslint --use-npm --no-import-alias --turbopack` and copy its files into the repo root (the repo is non-empty, so create-next-app can't target it directly). Delete `tmp-app`.
- [ ] **Step 3:** `next.config.ts`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`. Add `public/.nojekyll` (empty). Add `out/` to `.gitignore`.
- [ ] **Step 4:** Install test deps: `npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`. `vitest.config.ts` with jsdom env, `tests/setup.ts` importing jest-dom, alias `@/` → `src/`. Add `"test": "vitest run"`.
- [ ] **Step 5: Write failing test** `tests/build-output.test.ts`:
  ```ts
  it('static export produced index.html and .nojekyll', () => {
    expect(existsSync('out/index.html')).toBe(true)
    expect(existsSync('out/.nojekyll')).toBe(true)
  })
  ```
  Gate this file behind `process.env.AFTER_BUILD` (`describe.skipIf(!process.env.AFTER_BUILD)`) so unit runs don't require a build. Add script `"test:build": "next build && AFTER_BUILD=1 vitest run tests/build-output.test.ts"`.
- [ ] **Step 6:** Run `npm run test:build` → PASS.
- [ ] **Step 7: Commit** `chore: scaffold Next.js static export, move legacy assets`.

---

### Task 2: Content data layer (prepare the data)

**Files:**
- Create: `src/data/types.ts`, `src/data/profile.ts`, `src/data/experience.ts`, `src/data/awards.ts`, `src/data/projects.ts`, `src/data/research.ts`, `src/data/talks.ts`, `src/data/education.ts`, `src/data/derive.ts`
- Test: `tests/data/derive.test.ts`, `tests/data/content.test.ts`

**Interfaces:**
- Produces (types in `types.ts`):
  ```ts
  type YM = `${number}-${string}`            // 'YYYY-MM'
  type RoleKind = 'work' | 'startup' | 'program' | 'teaching'
  interface Role { org: string; title: string; start: YM; end: YM | null; location?: string; summary: string; bullets?: string[]; kind: RoleKind; logo?: string }
  type Rank = 'gold' | 'winner' | '1st-runner-up' | '2nd-runner-up' | 'honorable' | 'finalist' | 'special' | 'participant'
  interface Award { title: string; org?: string; date: string /* 'YYYY' | 'YYYY-MM' | 'YYYY-MM-DD' */; rank: Rank; featured?: boolean }
  interface Project { slug: string; name: string; tagline: string; stack: string[]; repo?: string; link?: string; image?: string; award?: string; featured: boolean }
  interface Paper { venue: string; year: number; title: string; url: string }
  interface Talk { title: string; role: string; date: string; org?: string }
  interface Education { school: string; degree: string; start: string; end: string }
  interface Profile { name: string; nickname: string; title: string; headline: string; summary: string; location: string; email: string; links: { github: string; linkedin: string; x: string }; photo: string; resume: string }
  ```
- Produces (helpers in `derive.ts`):
  - `sortRolesDesc(roles: Role[]): Role[]` — `end === null` first, then by `end` desc, then `start` desc.
  - `formatRange(start: YM, end: YM | null): string` — `'Jun 2026 – Present'`, `'Jan 2026 – May 2026'` (en dash).
  - `countWins(awards: Award[]): number` — counts ranks `gold | winner | 1st-runner-up | 2nd-runner-up`.
  - `featuredAwards(awards: Award[]): Award[]` — `featured`, sorted by date desc.
  - `awardsByYear(awards: Award[]): [year: string, Award[]][]` — year desc.

- [ ] **Step 1: Write failing tests** `tests/data/derive.test.ts`:
  - `sortRolesDesc` puts `{end:null,start:'2026-06'}` before `{end:'2026-05'}` before `{end:'2025-10'}`.
  - `formatRange('2026-06', null) === 'Jun 2026 – Present'`; `formatRange('2026-01','2026-05') === 'Jan 2026 – May 2026'`.
  - `countWins` on `[gold, winner, 1st, 2nd, finalist, participant]` → `4`.
  - `featuredAwards` returns only featured, newest first.
  - `awardsByYear` groups `'2025-08-04'` and `'2025-10'` under `'2025'`, years descending.
- [ ] **Step 2:** `npm test` → FAIL (module missing).
- [ ] **Step 3:** Implement `types.ts` and `derive.ts`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Write data files** from `public/resume.pdf` (LinkedIn export) and the GitHub profile README (`https://raw.githubusercontent.com/Celesca/Celesca/main/README.md`). Rules:
  - LinkedIn wording/dates win where both list a role. Keep LinkedIn bullets, trimmed to ≤ 3 per role, tightened for recruiters (lead with verb + outcome); do not invent metrics.
  - `experience.ts` must include (kind in brackets): SCB Professional AI Engineer, Credit Risk Data Analytics, Data & AI 2026-06→null [work]; SCB ML Engineer 2026-01→2026-05 [work]; SCB Tech Hub AI Engineer (PT, TCOE QA) 2025-11→2026-01 [work]; DeepCapital Junior Developer 2025-08→2026-03 [work]; SCG AI Engineer, IBE team 2025-03→2025-10 [work]; SEA Bridge Market Researcher Intern 2025-06→2025-08 [program]; SCB Tech Hub UX/UI Designer / Frontend 2025-02→2025-04 [work]; CP ALL AI Software Engineer (CAI Camp Gen 7) 2024-08→2024-10 [program]; AIAT Super AI Engineer SS5 L1–L3 2025-01→2025-10 as one role with bullets [program]; KMUTT TA CPE231 2025-01→2025-05 and CPE112 2024-08→2024-12 [teaching]; BorntoDev Tech Consultant 2026-03→2026-07 [work]; BorntoDev Dev Init #2 Back-end 2024-03→2024-06 and #1 Front-end 2023-09→2024-01 [program]; startups [startup]: Eduvice AI Evangelist & Lecturer 2026-07→null, Limitless Tech Corp. Co-Founder & CTO, Damy CTO, Oneput Director of Technology 2025-11→2026-06, Antiscamplus CEO, LONG CEO (undated startups: use best-known year from repo activity and mark `// TODO(folk): confirm dates`).
  - `education.ts`: KMUTT M.Eng/M.Sc CPE (Int'l) 2026-07→2028-06; KMUTT B.Eng CPE 2022-05→2026-05; Wat Suthiwararam School Math–Science Gifted 2016→2021.
  - `awards.ts`: every competition line in the README "Competition Lists" + top medals + KMUTT academic medals/scholarships. Featured (exactly these 8): Super AI SS5 Gold; YES Talent Camp 2025 Winner (Mitr Phol); BDI Hackathon 2025 Winner; FICS 2025 by NUS Winner; CMKL x AIFT VLM Smart Manufacturer Winner; DENSO SmartSafe Hackathon Winner; AI Thailand Hackathon 2025 2nd Runner-up; CAI Camp Gen 7 1st Runner-up.
  - `projects.ts` featured (6): MANJU (`Celesca/MANJU`, award: Super AI SS5 Gold / JCSSE2026), PSAT – Ruam Suk (`Celesca/psat`), VALZ (`Celesca/cmkl-hack`), Fraud Transaction Detection (`Celesca/fraud-transaction-detection`), Viora (`Celesca/viora`), DAMZ (`Celesca/DAMZ`, AI Thailand Hackathon 2025). Taglines from repo descriptions.
  - `research.ts`: JCSSE2026 MANJU (ResearchGate URL from README); IBDAP2026 Yeeping ECO (`https://ieeexplore.ieee.org/document/11677988/`).
  - `talks.ts`: speaker/lecturer/organizer items from README "Onsite Tech Events" (RC Tech Talk head speaker ×2, MLSA tech talk, CPE101 Azure IoT lecture, RC12 Python Camp speaker, CAIC 2025 organizer, MLSA Thailand organizer, Eduvice lecturer, BorntoDev blog writer).
  - `profile.ts`: name "Sawit Koseeyaumporn", nickname "Folk", title "AI Engineer @ SCB", headline from LinkedIn, summary from LinkedIn (de-`&nbsp;`), email `folk.sawit@gmail.com`, links github `https://github.com/Celesca`, linkedin `https://www.linkedin.com/in/sawit-koseeyaumporn-418941256/`, x `https://x.com/cfz_celesca`, photo `/images/Sawit.jpg`, resume `/resume.pdf`.
- [ ] **Step 6: Write content sanity test** `tests/data/content.test.ts`: every `Role.start` matches `/^\d{4}-\d{2}$/`; `end` null or same pattern and `>= start`; `featuredAwards(awards).length === 8`; `projects.filter(p=>p.featured).length === 6`; every `image`/`photo` path exists under `public/`; `countWins(awards) >= 20`.
- [ ] **Step 7:** `npm test` → PASS.
- [ ] **Step 8: Commit** `feat(data): typed portfolio content from LinkedIn + GitHub`.

---

### Task 3: Blog content pipeline

**Files:**
- Create: `src/lib/reading-time.ts`, `src/lib/posts.ts`, `content/blog/hello-world.mdx`
- Test: `tests/lib/reading-time.test.ts`, `tests/lib/posts.test.ts`, fixtures in `tests/fixtures/blog/`

**Interfaces:**
- Produces:
  ```ts
  interface PostMeta { slug: string; title: string; date: string /* YYYY-MM-DD */; description: string; tags: string[]; cover?: string; draft: boolean; readingMinutes: number }
  interface Post extends PostMeta { body: string /* raw MDX */ }
  readingTime(text: string): number          // minutes, min 1
  getAllPosts(dir?: string): PostMeta[]       // non-draft, date desc; dir defaults to content/blog
  getPost(slug: string, dir?: string): Post   // throws if missing
  ```

- [ ] **Step 1: Failing tests** `reading-time.test.ts`:
  - 1,000 Thai characters (e.g. `'ก'.repeat(1000)`) → `2` (Thai rate: 500 chars/min).
  - 450 English words → `2` (English rate: 225 words/min).
  - Mixed text sums both components, rounds up; empty string → `1`.
- [ ] **Step 2: Failing tests** `posts.test.ts` using fixture dir:
  - Returns posts sorted by date desc; `draft: true` excluded.
  - Missing `title` → throws an error whose message contains the filename.
  - `date: 2026-13-45` → throws, message contains filename.
  - Filename `สวัสดี.mdx` → throws `/slug must match \^\[a-z0-9-\]\+\$/` and contains filename.
  - `getPost('nope')` throws `/not found/`.
- [ ] **Step 3:** `npm test` → FAIL.
- [ ] **Step 4:** Implement with `gray-matter` + `fs`. Thai char detection: `/[฀-๿]/g`; English words = whitespace-split tokens after removing Thai chars. Slug = filename sans `.mdx`, must match `/^[a-z0-9-]+$/`.
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** Write `content/blog/hello-world.mdx` — a short real Thai post (title e.g. "สวัสดีจากท้องฟ้าสีม่วง", why the site was rebuilt, one fenced code block, tags `['nextjs','portfolio']`).
- [ ] **Step 7: Commit** `feat(blog): MDX post loader with Thai reading time`.

---

### Task 4: Visual design system (impeccable)

**Files:**
- Modify: `src/app/globals.css`, `src/app/layout.tsx`
- Create: `src/components/ui/Section.tsx`, `GlassCard.tsx`, `Badge.tsx`
- Test: `tests/ui/badge.test.tsx`

**Interfaces:**
- Produces:
  - `<Section id: string; eyebrow?: string; title: string; children>` — `<section id>` with `aria-labelledby`.
  - `<GlassCard as?: 'div'|'article'|'li'; className?; children>`.
  - `<Badge rank: Rank>` — gold styling only for `gold | winner`; label text from rank (`'1st-runner-up'` → `'1st Runner-up'`).
  - CSS tokens: `--color-sky-950`, `--color-nebula-700`, `--color-nebula-500`, `--color-star`, `--color-lavender`, `--color-gold`, font vars `--font-display`, `--font-sans`, `--font-thai`.

- [ ] **Step 1:** Invoke the `impeccable` skill with the spec §6.2 and Global Constraints palette; decide Latin display + body fonts (not Inter/Roboto/Arial defaults), type scale, spacing, card treatment. Record final tokens in `globals.css` (Tailwind v4 `@theme`).
- [ ] **Step 2: Failing test** `badge.test.tsx`: `<Badge rank="winner"/>` has class containing `gold`; `<Badge rank="finalist"/>` does not; `<Badge rank="1st-runner-up"/>` text is `1st Runner-up`.
- [ ] **Step 3:** Implement components; `layout.tsx` loads fonts with `next/font/google` (incl. `IBM_Plex_Sans_Thai` weights 400/600), sets `lang="en"`, dark background.
- [ ] **Step 4:** `npm test` → PASS; `npm run build` → success.
- [ ] **Step 5: Commit** `feat(ui): design tokens, fonts, base components`.

---

### Task 5: Motion infrastructure + starfield

**Files:**
- Create: `src/components/motion/useReducedMotion.ts`, `MotionProvider.tsx`, `Reveal.tsx`, `Starfield.tsx`
- Modify: `src/app/layout.tsx`
- Test: `tests/motion/reduced-motion.test.tsx`

**Interfaces:**
- Produces:
  - `useReducedMotion(): boolean` — subscribes to `matchMedia('(prefers-reduced-motion: reduce)')`; SSR value `false`.
  - `<MotionProvider>` (client) — when not reduced: creates Lenis, drives `ScrollTrigger.update` from Lenis scroll, adds `lenis.raf` to `gsap.ticker`; cleans up on unmount. When reduced: renders children only.
  - `<Reveal as?; delay?: number; children>` — fades/translates in via ScrollTrigger; when reduced, renders children with no inline transform/opacity.
  - `<Starfield/>` (client, `dynamic(..., { ssr:false })`) — fixed full-viewport canvas behind content (`aria-hidden`, `pointer-events:none`), 3 depth layers whose y-offset follows scroll progress, twinkle via shader time uniform, occasional shooting star; constraints from Global Constraints (DPR ≤ 1.5, pause on hidden, density by width, static frame when reduced). A CSS gradient sky sits beneath so the page looks right before/without WebGL.

- [ ] **Step 1: Failing test** `reduced-motion.test.tsx`: mock `matchMedia` → reduced; render `<Reveal><p>hi</p></Reveal>` → `hi` visible and wrapper has no inline `opacity` style; `useReducedMotion` returns `true`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement hook, `Reveal`, `MotionProvider`; `npm i gsap lenis three @react-three/fiber`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Implement `Starfield`; mount in `layout.tsx`.
- [ ] **Step 6: Verify in browser** (`npm run dev`, run skill): stars visible, parallax on scroll, smooth scroll active; with DevTools "emulate prefers-reduced-motion: reduce" → native scroll, static stars. Performance panel: no long frames > 50ms while scrolling.
- [ ] **Step 7: Commit** `feat(motion): Lenis + ScrollTrigger provider and WebGL starfield`.

---

### Task 6: Home page sections

**Files:**
- Create: `src/components/Nav.tsx`, `src/components/sections/{Hero,Highlights,Experience,Projects,Research,Speaking,Awards,BlogTeaser,Contact}.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/sections/home.test.tsx`

**Interfaces:**
- Consumes: Task 2 data + helpers, Task 3 `getAllPosts`, Task 4 UI, Task 5 `Reveal`/`useReducedMotion`.
- Section ids (nav anchors): `about`, `experience`, `projects`, `research`, `speaking`, `awards`, `blog`, `contact`.

- [ ] **Step 1: Failing test** `home.test.tsx` (render each section with real data):
  - `Hero` contains `profile.name`, `'AI Engineer'`, links with `href="/resume.pdf"` and `href="#contact"`.
  - `Highlights` shows `countWins(awards)` and the text `Gold`.
  - `Highlights` also shows `research.length` papers.
  - `Experience` renders roles in `sortRolesDesc` order (first item contains `'Professional, AI Engineer'`) and `formatRange` text `'Present'`, with filter tabs Work / Startups / Programs & Teaching (default Work), and an Education sub-block listing all `education` entries.
  - `Awards` initially shows exactly 8 featured items; after clicking "Show all" shows `awards.length` items grouped by year headings.
  - `BlogTeaser` shows ≤ 3 posts linking to `/blog/<slug>/`.
  - `Contact` has `mailto:folk.sawit@gmail.com`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement sections per spec §6.3. Choreography (builder's call within): Experience = pinned timeline where each role's star dot lights as it crosses viewport center; Projects = pinned horizontal gallery **only at ≥ 768px and not reduced** (`gsap.matchMedia`), else vertical stack; Highlights = count-up numbers (show final numbers immediately when reduced). Nav: sticky, compacts after 80px scroll, links to section ids + `/blog/`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: No-JS check:** `npm run build` then `grep -c "Sawit Koseeyaumporn" out/index.html` ≥ 1 and `grep -c "Professional, AI Engineer" out/index.html` ≥ 1.
- [ ] **Step 6: Browser check** at 1440px and 390px widths: Projects pinned on desktop, stacked on phone; no horizontal page overflow at 390px; awards expand works.
- [ ] **Step 7: Commit** `feat(home): scroll-driven portfolio sections`.

---

### Task 7: Blog pages + RSS

**Files:**
- Create: `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/rss.xml/route.ts`, `src/components/mdx/components.tsx`
- Test: extend `tests/build-output.test.ts`

**Interfaces:**
- Consumes: `getAllPosts`, `getPost` (Task 3).
- `[slug]/page.tsx`: `generateStaticParams()` from `getAllPosts()`; `dynamicParams = false`; `generateMetadata` → title/description; renders `next-mdx-remote/rsc` `MDXRemote` with `rehype-pretty-code` (theme with purple tones, e.g. `tokyo-night`) and article wrapper `lang="th"` using `--font-thai`, line-height 1.9.
- `rss.xml/route.ts`: `export const dynamic = 'force-static'`; RSS 2.0 with site URL `https://celesca.github.io`, one `<item>` per post linking `https://celesca.github.io/blog/<slug>/`.

- [ ] **Step 1: Failing test** (AFTER_BUILD-gated): `out/blog/index.html` exists and contains `hello-world`; `out/blog/hello-world/index.html` exists and contains `lang="th"`; `out/rss.xml` contains `<item>` and `https://celesca.github.io/blog/hello-world/`.
- [ ] **Step 2:** `npm run test:build` → FAIL.
- [ ] **Step 3:** `npm i next-mdx-remote gray-matter rehype-pretty-code shiki`; implement pages, list (title, Thai date via `Intl.DateTimeFormat('th-TH')`, description, tags, reading minutes), RSS.
- [ ] **Step 4:** `npm run test:build` → PASS.
- [ ] **Step 5: Browser check:** `npx serve out` → open `/blog/hello-world/`, hard-refresh: renders (no 404), Thai tone marks not clipped, code block highlighted.
- [ ] **Step 6: Commit** `feat(blog): Thai blog list, post pages, RSS`.

---

### Task 8: Deploy pipeline, README, final review, force-push

**Files:**
- Create: `.github/workflows/deploy.yml`
- Modify: `README.md`

- [ ] **Step 1:** `deploy.yml`: on push to `main` + `workflow_dispatch`; permissions `contents: read, pages: write, id-token: write`; concurrency group `pages`; job build: `actions/checkout@v4`, `actions/setup-node@v4` (node 22, cache npm), `npm ci`, `npm test`, `npm run build`, `actions/upload-pages-artifact@v3` with `path: out`; job deploy: `actions/deploy-pages@v4`.
- [ ] **Step 2:** README: what the site is, `npm run dev`, **"Write a blog post"** (create `content/blog/<ascii-slug>.mdx`, frontmatter fields `title, date, description, tags, cover?, draft?`, push), **"Swap photos"** (replace files in `public/images/`), **"Update experience/awards"** (edit `src/data/*.ts`).
- [ ] **Step 3: Full verification:** `npm test` all PASS; `npm run test:build` PASS; `npx serve out` and run Lighthouse (mobile) on `/` → Perf ≥ 85, A11y ≥ 95; record scores in the commit message body.
- [ ] **Step 4: Commit** `ci: GitHub Pages deploy workflow; docs: README`.
- [ ] **Step 5: Ask Folk to confirm** before any push, and to set repo Settings → Pages → Source = "GitHub Actions".
- [ ] **Step 6 (after confirmation):** `git push origin legacy-v1`; `git push --force origin redesign:main`. Watch the Actions run; verify `https://celesca.github.io/` and `https://celesca.github.io/blog/hello-world/` load.
