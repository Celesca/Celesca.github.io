import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { awards } from "@/data/awards";
import { countWins, featuredAwards } from "@/data/derive";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const YM = /^\d{4}-(0[1-9]|1[0-2])$/;
const publicPath = (p: string) => path.join(process.cwd(), "public", p);

describe("content data", () => {
  it.each(experience.map((r) => [`${r.org} — ${r.title}`, r] as const))("role %s has valid dates", (_, r) => {
    expect(r.start).toMatch(YM);
    if (r.end !== null) {
      expect(r.end).toMatch(YM);
      expect(r.end >= r.start).toBe(true);
    }
  });
  it("features exactly 8 awards", () => expect(featuredAwards(awards)).toHaveLength(8));
  it("features exactly 6 projects", () => expect(projects.filter((p) => p.featured)).toHaveLength(6));
  it("has 20+ wins", () => expect(countWins(awards)).toBeGreaterThanOrEqual(20));
  it("references only images that exist", () => {
    const paths = [profile.photo, profile.resume, ...projects.flatMap((p) => (p.image ? [p.image] : []))];
    for (const p of paths) expect(existsSync(publicPath(p)), p).toBe(true);
  });
});
