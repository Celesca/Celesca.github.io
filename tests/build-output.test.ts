import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe.skipIf(!process.env.AFTER_BUILD)("static export output", () => {
  it("produced index.html and .nojekyll", () => {
    expect(existsSync("out/index.html")).toBe(true);
    expect(existsSync("out/.nojekyll")).toBe(true);
  });
});
