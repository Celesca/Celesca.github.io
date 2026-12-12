import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Awards } from "@/components/sections/Awards";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { Projects } from "@/components/sections/Projects";
import { Research } from "@/components/sections/Research";
import { Speaking } from "@/components/sections/Speaking";
import { awards } from "@/data/awards";
import { countWins, featuredAwards } from "@/data/derive";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { research } from "@/data/research";
import type { PostMeta } from "@/lib/posts";

const post = (slug: string, date: string): PostMeta => ({
  slug, date, title: `โพสต์ ${slug}`, description: "d", tags: [], draft: false, readingMinutes: 3,
});

describe("Hero", () => {
  it("states name, role and the two primary actions", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(profile.name);
    expect(screen.getAllByText(/AI Engineer/).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /resume/i })).toHaveAttribute("href", "/resume.pdf");
    expect(screen.getByRole("link", { name: /contact/i })).toHaveAttribute("href", "#contact");
  });
});

describe("Highlights", () => {
  it("shows wins, papers and the gold medal", () => {
    render(<Highlights />);
    const region = screen.getByRole("region", { name: /highlights/i });
    expect(within(region).getByText(String(countWins(awards)))).toBeInTheDocument();
    expect(within(region).getByText(String(research.length))).toBeInTheDocument();
    expect(within(region).getAllByText(/Gold/).length).toBeGreaterThan(0);
  });
});

describe("Experience", () => {
  it("lists work newest first, current role marked Present", () => {
    render(<Experience />);
    const items = within(screen.getByRole("list", { name: /work/i })).getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Professional, AI Engineer");
    expect(items[0]).toHaveTextContent("Present");
  });
  it("switches to startups via tabs", async () => {
    render(<Experience />);
    await userEvent.click(screen.getByRole("tab", { name: /startups/i }));
    expect(screen.getByRole("list", { name: /startups/i })).toHaveTextContent("Eduvice");
  });
  it("shows every education entry", () => {
    render(<Experience />);
    for (const e of education) expect(screen.getAllByText(e.degree).length).toBeGreaterThan(0);
  });
});

describe("Projects / Research / Speaking", () => {
  it("renders six featured projects with repo links", () => {
    render(<Projects />);
    expect(screen.getAllByRole("article")).toHaveLength(6);
    expect(screen.getByRole("link", { name: /MANJU/ })).toHaveAttribute("href", "https://github.com/Celesca/MANJU");
  });
  it("links both papers", () => {
    render(<Research />);
    expect(screen.getAllByRole("link")).toHaveLength(research.length);
  });
  it("lists talks", () => {
    render(<Speaking />);
    expect(screen.getByText(/RC Tech Talk Next Gen/)).toBeInTheDocument();
  });
});

describe("Awards", () => {
  it("shows the 8 featured first, then everything grouped by year", async () => {
    render(<Awards />);
    expect(screen.getAllByRole("listitem")).toHaveLength(featuredAwards(awards).length);
    await userEvent.click(screen.getByRole("button", { name: /show all/i }));
    expect(screen.getAllByRole("listitem")).toHaveLength(awards.length);
    expect(screen.getByRole("heading", { name: "2025" })).toBeInTheDocument();
  });
});

describe("BlogTeaser", () => {
  it("shows at most three posts linking to their pages", () => {
    render(<BlogTeaser posts={[post("a", "2026-04-01"), post("b", "2026-03-01"), post("c", "2026-02-01"), post("d", "2026-01-01")]} />);
    const links = screen.getAllByRole("link").filter((a) => a.getAttribute("href")?.startsWith("/blog/") && a.getAttribute("href") !== "/blog/");
    expect(links.map((a) => a.getAttribute("href"))).toEqual(["/blog/a/", "/blog/b/", "/blog/c/"]);
  });
});

describe("Contact", () => {
  it("offers email", () => {
    render(<Contact />);
    expect(screen.getByRole("link", { name: /folk\.sawit@gmail\.com/ })).toHaveAttribute("href", "mailto:folk.sawit@gmail.com");
  });
});
