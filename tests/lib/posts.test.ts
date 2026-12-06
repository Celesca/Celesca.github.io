import path from "node:path";
import { describe, expect, it } from "vitest";
import { getAllPosts, getPost } from "@/lib/posts";

const fx = (name: string) => path.join(process.cwd(), "tests/fixtures", name);

describe("getAllPosts", () => {
  it("returns non-draft posts newest first", () => {
    expect(getAllPosts(fx("blog-ok")).map((p) => p.slug)).toEqual(["newer", "older"]);
  });
  it("includes reading minutes and defaults tags/draft", () => {
    const [p] = getAllPosts(fx("blog-ok"));
    expect(p.readingMinutes).toBe(1);
    expect(p.tags).toEqual(["b"]);
    expect(p.draft).toBe(false);
  });
  it("names the file when title is missing", () => {
    expect(() => getAllPosts(fx("blog-no-title"))).toThrow(/untitled\.mdx.*title/);
  });
  it("names the file when the date is invalid", () => {
    expect(() => getAllPosts(fx("blog-bad-date"))).toThrow(/baddate\.mdx.*date/);
  });
  it("rejects non-ASCII filenames with the slug rule", () => {
    expect(() => getAllPosts(fx("blog-thai-name"))).toThrow(/สวัสดี\.mdx.*slug must match \^\[a-z0-9-\]\+\$/);
  });
});

describe("getPost", () => {
  it("returns the body", () => {
    expect(getPost("older", fx("blog-ok")).body.trim()).toBe("สวัสดี");
  });
  it("throws for a missing post", () => {
    expect(() => getPost("nope", fx("blog-ok"))).toThrow(/not found/);
  });
});

describe("content/blog", () => {
  it("every real post is valid and the sample post is published", () => {
    expect(getAllPosts().map((p) => p.slug)).toContain("hello-world");
  });
});
