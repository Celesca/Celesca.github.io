"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

interface RevealProps {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Content is visible in the HTML by default. With motion allowed, elements that start
 * below the fold settle in (lift + un-blur) when they enter; reduced motion leaves them untouched.
 */
export function Reveal({ as: Tag = "div", delay = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen: never hide it
    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0, y: 28, filter: "blur(6px)" },
      {
        autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1, delay, ease: "expo.out",
        clearProps: "transform,filter,opacity,visibility",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
