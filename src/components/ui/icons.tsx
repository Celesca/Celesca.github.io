import type { SVGProps } from "react";

const base = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowUpRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M5 11 11 5M6 5h5v5" /></svg>
);
export const ArrowDown = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M8 3v10M4 9l4 4 4-4" /></svg>
);
export const ArrowRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 8h10M9 4l4 4-4 4" /></svg>
);

/** A star whose size encodes magnitude (brighter = larger). */
export function MagStar({ size = 10, gold = false }: { size?: number; gold?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" aria-hidden="true" className={gold ? "text-gold" : "text-lavender"}>
      <path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z" fill="currentColor" />
    </svg>
  );
}
