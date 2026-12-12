"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/components/motion/gsap";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ArrowUpRight, MagStar } from "@/components/ui/icons";
import { projects } from "@/data/projects";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const featured = projects.filter((p) => p.featured);

  // Desktop + motion allowed: pin the section and drift the plates sideways. Otherwise a normal grid.
  useEffect(() => {
    const section = sectionRef.current, track = trackRef.current;
    if (!section || !track || reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="projects" aria-labelledby="projects-title" className="relative overflow-hidden px-5 py-20 sm:px-8 md:flex md:min-h-[100svh] md:flex-col md:justify-center md:py-20">
      <div className="mx-auto mb-12 w-full max-w-6xl md:mb-14">
        <h2 id="projects-title" className="text-3xl font-medium text-star sm:text-4xl md:text-5xl">Selected projects</h2>
        <p className="mt-4 max-w-[62ch] text-lg text-lavender">
          Six builds that went furthest — most started as 24-hour hackathon prototypes.
        </p>
      </div>
      <div
        ref={trackRef}
        className="mx-auto grid w-full max-w-6xl gap-5 sm:grid-cols-2 md:flex md:w-auto md:max-w-none md:gap-6 md:pl-[max(1.25rem,calc((100vw-72rem)/2))] md:pr-[10vw]"
      >
        {featured.map((p, i) => (
          <article
            key={p.slug}
            className="group relative flex min-h-[22rem] flex-col rounded-2xl border border-line bg-sky-900/70 p-7 transition-colors duration-300 hover:border-lavender/40 md:w-[24rem] md:shrink-0 lg:w-[26rem]"
          >
            <p className="num flex items-center gap-2 text-xs text-dim">
              <MagStar size={9} gold={Boolean(p.award)} /> OBJ-{String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-8 text-2xl font-medium text-star md:text-3xl">
              <a href={p.repo ?? p.link} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none group-has-[:focus-visible]:outline">
                {p.name}
              </a>
            </h3>
            <p className="mt-4 text-star/80">{p.tagline}</p>
            {p.award && <p className="mt-4 text-sm font-medium text-gold">{p.award}</p>}
            <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Stack">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-line px-2.5 py-1 text-xs text-lavender">{s}</li>
              ))}
            </ul>
            <ArrowUpRight className="absolute right-7 top-7 text-lavender transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-star" />
          </article>
        ))}
      </div>
    </section>
  );
}
