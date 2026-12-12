import type { Rank } from "@/data/types";

const LABELS: Record<Rank, string> = {
  gold: "Gold Medal",
  winner: "Winner",
  "1st-runner-up": "1st Runner-up",
  "2nd-runner-up": "2nd Runner-up",
  honorable: "Honorable Mention",
  finalist: "Finalist",
  special: "Honor",
  participant: "Participant",
};

const GOLD: ReadonlySet<Rank> = new Set(["gold", "winner"]);

export function rankLabel(rank: Rank): string {
  return LABELS[rank];
}

export function Badge({ rank }: { rank: Rank }) {
  const tone = GOLD.has(rank)
    ? "badge-gold border-gold/45 bg-gold/10 text-gold"
    : "border-line bg-sky-800/60 text-lavender";
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${tone}`}>
      {LABELS[rank]}
    </span>
  );
}
