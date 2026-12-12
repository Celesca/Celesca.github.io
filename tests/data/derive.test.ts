import { describe, expect, it } from "vitest";
import { awardsByYear, countWins, featuredAwards, formatRange, sortRolesDesc } from "@/data/derive";
import type { Award, Role } from "@/data/types";

const role = (start: Role["start"], end: Role["end"], title: string = start): Role => ({
  org: "o", title, start, end, summary: "", kind: "work",
});
const award = (date: string, rank: Award["rank"], featured = false, title = date): Award => ({
  title, date, rank, featured,
});

describe("sortRolesDesc", () => {
  it("puts current roles first, then most recently ended", () => {
    const out = sortRolesDesc([role("2025-03", "2025-10", "c"), role("2026-06", null, "a"), role("2026-01", "2026-05", "b")]);
    expect(out.map((r) => r.title)).toEqual(["a", "b", "c"]);
  });
  it("breaks end-date ties by start desc", () => {
    const out = sortRolesDesc([role("2024-01", "2025-05", "old"), role("2025-01", "2025-05", "new")]);
    expect(out.map((r) => r.title)).toEqual(["new", "old"]);
  });
});

describe("formatRange", () => {
  it("formats an open-ended range as Present", () => {
    expect(formatRange("2026-06", null)).toBe("Jun 2026 – Present");
  });
  it("formats a closed range", () => {
    expect(formatRange("2026-01", "2026-05")).toBe("Jan 2026 – May 2026");
  });
});

describe("countWins", () => {
  it("counts gold, winner and podium runner-ups only", () => {
    const ranks: Award["rank"][] = ["gold", "winner", "1st-runner-up", "2nd-runner-up", "finalist", "participant"];
    expect(countWins(ranks.map((r) => award("2025", r)))).toBe(4);
  });
});

describe("featuredAwards", () => {
  it("returns only featured awards, newest first", () => {
    const out = featuredAwards([award("2024-08", "winner", true, "x"), award("2025-10", "winner", false, "y"), award("2025-11-30", "winner", true, "z")]);
    expect(out.map((a) => a.title)).toEqual(["z", "x"]);
  });
});

describe("awardsByYear", () => {
  it("groups by year with years descending", () => {
    const out = awardsByYear([award("2024-02", "finalist"), award("2025-08-04", "winner"), award("2025-10", "winner")]);
    expect(out.map(([y, list]) => [y, list.length])).toEqual([["2025", 2], ["2024", 1]]);
  });
});
