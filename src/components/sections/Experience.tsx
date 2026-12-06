"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Section } from "@/components/ui/Section";
import { formatRange, sortRolesDesc } from "@/data/derive";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import type { RoleKind } from "@/data/types";

const TABS: { label: string; kinds: RoleKind[] }[] = [
  { label: "Work", kinds: ["work"] },
  { label: "Startups", kinds: ["startup"] },
  { label: "Programs & Teaching", kinds: ["program", "teaching"] },
];

export function Experience() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const baseId = useId();
  const tab = TABS[active];
  const roles = sortRolesDesc(experience.filter((r) => tab.kinds.includes(r.kind)));

  // Meridian: each entry's star ignites as it crosses the middle band of the viewport, and stays lit.
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-entry]");
    if (!items) return;
    if (reduced || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-lit"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const passed = e.boundingClientRect.top < 0;
          if (e.isIntersecting || passed) {
            e.target.classList.add("is-lit");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [active, reduced]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (active + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <Section id="experience" title="Experience" lede="From student internships to production AI at Thailand's largest banks and conglomerates.">
      <div role="tablist" aria-label="Experience type" className="mb-12 flex flex-wrap gap-2" onKeyDown={onKey}>
        {TABS.map((t, i) => (
          <button
            key={t.label}
            id={`${baseId}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
              i === active ? "border-star bg-star text-sky-950" : "border-line text-lavender hover:border-lavender/50 hover:text-star"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="grid gap-16 lg:grid-cols-[1fr_18rem]">
        <ol ref={listRef} aria-label={tab.label} className="meridian relative">
          {roles.map((r) => (
            <li key={`${r.org}-${r.title}-${r.start}`} data-entry className="meridian-entry relative pb-12 pl-10 last:pb-0">
              <span aria-hidden="true" className="meridian-star" />
              <p className="num text-sm text-lavender">{formatRange(r.start, r.end)}</p>
              <h3 className="mt-2 font-sans text-xl font-semibold tracking-normal text-star md:text-2xl">
                {r.title}
              </h3>
              <p className="mt-1 text-base text-lavender">{r.org}</p>
              <p className="mt-3 max-w-[65ch] text-star/80">{r.summary}</p>
              {r.bullets && (
                <ul className="mt-3 max-w-[65ch] space-y-2 text-star/80">
                  {r.bullets.map((b) => (
                    <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-lavender/60">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <aside aria-labelledby="education-title" className="lg:sticky lg:top-28 lg:self-start">
          <h3 id="education-title" className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-lavender">
            Education
          </h3>
          <ul className="mt-5 space-y-6">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="num text-xs text-dim">{e.start}–{e.end}</p>
                <p className="mt-1 font-medium text-star">{e.degree}</p>
                <p className="text-sm text-lavender">{e.school}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
