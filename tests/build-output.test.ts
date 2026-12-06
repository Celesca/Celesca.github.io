import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(p, "utf8");

describe.skipIf(!process.env.AFTER_BUILD)("static export output", () => {
  it("produced index.html and .nojekyll", () => {
    expect(existsSync("out/index.html")).toBe(true);
    expect(existsSync("out/.nojekyll")).toBe(true);
  });

  it("puts the headline facts in the static HTML (no JS needed)", () => {
    const html = read("out/index.html");
    expect(html).toContain("Sawit Koseeyaumporn");
    expect(html).toContain("Professional, AI Engineer");
  });

  it("emits the blog index linking the sample post", () => {
    expect(read("out/blog/index.html")).toContain("/blog/hello-world/");
  });

  it("emits each post as a folder index so deep links survive a refresh on GitHub Pages", () => {
    const html = read("out/blog/hello-world/index.html");
    expect(html).toContain('lang="th"');
    expect(html).toContain("สวัสดีจากท้องฟ้าสีม่วง");
  });

  it("emits an RSS feed with absolute post URLs", () => {
    const rss = read("out/rss.xml");
    expect(rss).toContain("<item>");
    expect(rss).toContain("https://celesca.github.io/blog/hello-world/");
  });
});
