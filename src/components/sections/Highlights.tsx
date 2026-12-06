import { awards } from "@/data/awards";
import { countWins } from "@/data/derive";
import { experience } from "@/data/experience";
import { research } from "@/data/research";
import { MagStar } from "@/components/ui/icons";
import { CountUp } from "./CountUp";

export function Highlights() {
  const orgs = new Set(experience.filter((r) => r.kind === "work").map((r) => r.org.split(" – ")[0])).size;
  const rows = [
    { mag: "−1.0", value: null, label: "Gold Medal", detail: "Super AI Engineer Season 5 · AIAT, 2025", gold: true },
    { mag: "0.2", value: countWins(awards), label: "podium finishes", detail: "Hackathons and national competitions, 2022–2026", gold: false },
    { mag: "0.8", value: research.length, label: "published papers", detail: research.map((p) => p.venue).join(" · "), gold: false },
    { mag: "1.4", value: orgs, label: "engineering teams", detail: "SCB, SCG, DeepCapital, BorntoDev and more", gold: false },
  ];
  return (
    <section id="highlights" aria-labelledby="highlights-title" className="px-5 py-12 sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="highlights-title" className="sr-only">Highlights</h2>
        <dl className="grid border-y border-line md:grid-cols-4">
          {rows.map((r) => (
            <div key={r.label} className="flex flex-col gap-3 border-line py-8 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-t-0">
              <span className="num flex items-center gap-2 text-xs text-dim">
                <MagStar size={r.gold ? 12 : 9} gold={r.gold} /> mag {r.mag}
              </span>
              <dt className="order-2 text-sm text-lavender">{r.detail}</dt>
              <dd className="order-1 font-display text-2xl font-medium text-star">
                {r.value === null ? <span className="text-gold">{r.label}</span> : (
                  <>
                    <CountUp value={r.value} className="num text-4xl font-medium" /> {r.label}
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
