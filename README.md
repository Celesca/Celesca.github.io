# celesca.github.io

Portfolio and Thai blog of **Sawit "Folk" Koseeyaumporn** — AI Engineer @ SCB, Gold Medalist of Super AI Engineer Season 5.

Built with Next.js (static export), Tailwind CSS, GSAP ScrollTrigger + Lenis, and a hand-written WebGL starfield. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # unit tests
npm run test:build   # production build + output checks
```

## Write a blog post

1. Create `content/blog/<slug>.mdx`. The file name is the URL, so use lowercase English letters, numbers and dashes only (e.g. `my-first-agent.mdx` → `/blog/my-first-agent/`).
2. Start the file with frontmatter:

   ```yaml
   ---
   title: ชื่อบทความ
   date: 2026-12-07          # YYYY-MM-DD, must be a real date
   description: สรุปสั้น ๆ หนึ่งประโยค
   tags: [ai, hackathon]
   draft: false              # true = hidden from the site
   ---
   ```

3. Write the post in Markdown/MDX (Thai is fine). Code blocks are highlighted automatically.
4. Commit and push to `main`. The site and `/rss.xml` rebuild on their own.

A post with a missing title, an impossible date or a non-English file name stops the build with a message naming the file.

## Update content

| What | Where |
|---|---|
| Name, headline, links, email | `src/data/profile.ts` |
| Jobs, startups, programs, teaching | `src/data/experience.ts` (dates marked `TODO(folk)` need confirming) |
| Awards (`featured: true` = shown on the home page; keep 8) | `src/data/awards.ts` |
| Featured projects | `src/data/projects.ts` |
| Papers | `src/data/research.ts` |
| Talks and community | `src/data/talks.ts` |
| Education | `src/data/education.ts` |

## Swap photos and resume

- Profile photo: replace `public/images/Sawit.jpg` (or point `photo` in `src/data/profile.ts` at a new file in `public/images/`).
- Resume: replace `public/resume.pdf`.
- Project images: add files under `public/images/` and set `image` in `src/data/projects.ts`.
