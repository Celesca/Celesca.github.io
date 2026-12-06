/** Year-month, e.g. "2026-06". */
export type YM = `${number}-${string}`;

export type RoleKind = "work" | "startup" | "program" | "teaching";

export interface Role {
  org: string;
  title: string;
  start: YM;
  end: YM | null;
  location?: string;
  summary: string;
  bullets?: string[];
  kind: RoleKind;
  logo?: string;
}

export type Rank =
  | "gold"
  | "winner"
  | "1st-runner-up"
  | "2nd-runner-up"
  | "honorable"
  | "finalist"
  | "special"
  | "participant";

export interface Award {
  title: string;
  org?: string;
  /** "YYYY" | "YYYY-MM" | "YYYY-MM-DD" */
  date: string;
  rank: Rank;
  featured?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  stack: string[];
  repo?: string;
  link?: string;
  image?: string;
  award?: string;
  featured: boolean;
}

export interface Paper {
  venue: string;
  year: number;
  title: string;
  url: string;
}

export interface Talk {
  title: string;
  role: string;
  date: string;
  org?: string;
}

export interface Education {
  school: string;
  degree: string;
  start: string;
  end: string;
}

export interface Profile {
  name: string;
  nickname: string;
  title: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  links: { github: string; linkedin: string; x: string };
  photo: string;
  resume: string;
}
