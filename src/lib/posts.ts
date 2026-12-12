import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { JSON_SCHEMA, load } from "js-yaml";
import { readingTime } from "./reading-time";

export interface PostMeta {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  description: string;
  tags: string[];
  cover?: string;
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  /** Raw MDX source (without frontmatter). */
  body: string;
}

const DEFAULT_DIR = path.join(process.cwd(), "content/blog");
const SLUG = /^[a-z0-9-]+$/;

// JSON schema keeps `date` a string, so impossible dates like 2026-13-45 are not silently rolled over.
const matterOptions = {
  engines: { yaml: (s: string) => load(s, { schema: JSON_SCHEMA }) as object },
};

function isValidDate(s: unknown): s is string {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

function readPost(file: string): Post {
  const name = path.basename(file);
  const slug = name.replace(/\.mdx$/, "");
  const fail = (msg: string) => new Error(`[blog] ${name}: ${msg}`);
  if (!SLUG.test(slug)) throw fail("slug must match ^[a-z0-9-]+$ (rename the file using ASCII, e.g. my-post.mdx)");

  const { data, content } = matter(fs.readFileSync(file, "utf8"), matterOptions);
  if (typeof data.title !== "string" || !data.title.trim()) throw fail("frontmatter `title` is required");
  if (!isValidDate(data.date)) throw fail(`frontmatter \`date\` must be a real date as YYYY-MM-DD (got ${JSON.stringify(data.date)})`);
  if (typeof data.description !== "string") throw fail("frontmatter `description` is required");

  return {
    slug,
    title: data.title,
    date: data.date,
    description: data.description,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: typeof data.cover === "string" ? data.cover : undefined,
    draft: data.draft === true,
    readingMinutes: readingTime(content),
    body: content,
  };
}

function readAll(dir: string): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readPost(path.join(dir, f)));
}

export function getAllPosts(dir: string = DEFAULT_DIR): PostMeta[] {
  return readAll(dir)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(({ body: _body, ...meta }) => meta);
}

export function getPost(slug: string, dir: string = DEFAULT_DIR): Post {
  const post = readAll(dir).find((p) => p.slug === slug && !p.draft);
  if (!post) throw new Error(`[blog] post "${slug}" not found`);
  return post;
}
