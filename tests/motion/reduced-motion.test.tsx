import { render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("prefers-reduced-motion") ? reduce : false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

afterEach(() => vi.unstubAllGlobals());

describe("reduced motion", () => {
  it("useReducedMotion reports the user preference", () => {
    mockReducedMotion(true);
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);
  });

  it("Reveal leaves content fully visible with no inline animation styles", () => {
    mockReducedMotion(true);
    render(<Reveal><p>hello stars</p></Reveal>);
    const text = screen.getByText("hello stars");
    expect(text).toBeVisible();
    expect(text.parentElement?.getAttribute("style") ?? "").not.toMatch(/opacity|transform/);
  });

  it("Reveal renders content in the HTML even when motion is allowed", () => {
    mockReducedMotion(false);
    render(<Reveal><p>visible first</p></Reveal>);
    expect(screen.getByText("visible first")).toBeInTheDocument();
  });
});
