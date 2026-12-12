import type { Award, Rank, Role, YM } from "./types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WIN_RANKS: ReadonlySet<Rank> = new Set(["gold", "winner", "1st-runner-up", "2nd-runner-up"]);

const desc = (a: string, b: string) => (a < b ? 1 : a > b ? -1 : 0);

export function sortRolesDesc(roles: Role[]): Role[] {
  return [...roles].sort((a, b) => {
    if (a.end === null && b.end !== null) return -1;
    if (b.end === null && a.end !== null) return 1;
    return desc(a.end ?? "", b.end ?? "") || desc(a.start, b.start);
  });
}

function formatYM(ym: YM): string {
  const [y, m] = ym.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatRange(start: YM, end: YM | null): string {
  return `${formatYM(start)} – ${end ? formatYM(end) : "Present"}`;
}

export function countWins(awards: Award[]): number {
  return awards.filter((a) => WIN_RANKS.has(a.rank)).length;
}

export function featuredAwards(awards: Award[]): Award[] {
  return awards.filter((a) => a.featured).sort((a, b) => desc(a.date, b.date));
}

export function awardsByYear(awards: Award[]): [year: string, awards: Award[]][] {
  const groups = new Map<string, Award[]>();
  for (const a of [...awards].sort((x, y) => desc(x.date, y.date))) {
    const year = a.date.slice(0, 4);
    groups.set(year, [...(groups.get(year) ?? []), a]);
  }
  return [...groups.entries()];
}
