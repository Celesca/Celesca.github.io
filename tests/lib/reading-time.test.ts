import { describe, expect, it } from "vitest";
import { readingTime } from "@/lib/reading-time";

describe("readingTime", () => {
  it("counts Thai by characters (500 chars/min)", () => {
    expect(readingTime("ก".repeat(1000))).toBe(2);
  });
  it("counts English by words (225 words/min)", () => {
    expect(readingTime(Array(450).fill("word").join(" "))).toBe(2);
  });
  it("sums mixed Thai and English and rounds up", () => {
    // 500 Thai chars = 1 min, 113 words ≈ 0.5 min → 2
    expect(readingTime("ก".repeat(500) + " " + Array(113).fill("w").join(" "))).toBe(2);
  });
  it("is at least 1 minute", () => {
    expect(readingTime("")).toBe(1);
  });
});
