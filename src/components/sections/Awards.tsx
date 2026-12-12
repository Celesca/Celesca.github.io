"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { MagStar } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { awards } from "@/data/awards";
import { awardsByYear, countWins, featuredAwards } from "@/data/derive";
import type { Award, Rank } from "@/data/types";

const MAG: Record<Rank, number> = {
  gold: 16, winner: 14, "1st-runner-up": 12, "2nd-runner-up": 11, honorable: 9, special: 9, finalist: 8, participant: 6,
};

function AwardRow({ a }: { a: Award }) {
  const gold = a.rank === "gold" || a.rank === "winner";
  return (
    <li className="grid grid-cols-[1.5rem_1fr] items-start gap-3 border-t border-line py-4 sm:grid-cols-[1.5rem_1fr_auto] sm:items-center">
      <span className="flex h-6 items-center justify-center"><MagStar size={MAG[a.rank]} gold={gold} /></span>
      <span>
        <span className="block font-medium text-star">{a.title}</span>
        <span className="num text-xs text-dim">{a.date.slice(0, 7)}{a.org ? <span className="font-sans text-lavender"> · {a.org}</span> : null}</span>
      </span>
      <span className="col-start-2 sm:col-start-3"><Badge rank={a.rank} /></span>
    </li>
  );
}

export function Awards() {
  const [all, setAll] = useState(false);
  const featured = featuredAwards(awards);

  return (
    <Section id="awards" title="Awards" lede={`${countWins(awards)} podium finishes since 2022. Star size marks the result — gold for wins.`}>
      {all ? (
        <div className="space-y-12">
          {awardsByYear(awards).map(([year, list]) => (
            <div key={year} className="grid gap-4 md:grid-cols-[8rem_1fr]">
              <h3 className="num text-2xl font-medium text-lavender">{year}</h3>
              <ul>{list.map((a) => <AwardRow key={`${a.title}-${a.date}`} a={a} />)}</ul>
            </div>
          ))}
        </div>
      ) : (
        <ul className="grid gap-x-12 md:grid-cols-2">
          {featured.map((a) => <AwardRow key={a.title} a={a} />)}
        </ul>
      )}
      <button
        type="button"
        onClick={() => setAll((v) => !v)}
        aria-expanded={all}
        className="mt-10 rounded-full border border-lavender/40 px-5 py-2.5 text-sm font-semibold text-star transition-colors hover:border-star hover:bg-star/5"
      >
        {all ? "Show highlights only" : `Show all ${awards.length} awards`}
      </button>
    </Section>
  );
}
