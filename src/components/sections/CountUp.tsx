"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/components/motion/gsap";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/** Renders the final value in HTML; with motion allowed, counts up once when scrolled into view. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || el.getBoundingClientRect().top < window.innerHeight) return;
    const state = { n: 0 };
    el.textContent = "0";
    const tween = gsap.to(state, {
      n: value, duration: 1.6, ease: "expo.out",
      onUpdate: () => { el.textContent = String(Math.round(state.n)); },
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      el.textContent = String(value);
    };
  }, [value, reduced]);

  return <span ref={ref} className={className}>{value}</span>;
}
