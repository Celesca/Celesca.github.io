import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Unmount between tests (RTL only auto-cleans when vitest globals are enabled).
afterEach(() => cleanup());

// Mirror next.config.ts `trailingSlash: true` so next/link renders the same hrefs as the build.
process.env.__NEXT_TRAILING_SLASH = "true";

// jsdom has no matchMedia; GSAP reads it at import time. Default: no media query matches.
if (typeof window !== "undefined" && !window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false, media: query, onchange: null,
      addEventListener: () => {}, removeEventListener: () => {},
      addListener: () => {}, removeListener: () => {}, dispatchEvent: () => false,
    }) as MediaQueryList;
}
