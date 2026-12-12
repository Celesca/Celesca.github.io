import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";

describe("Badge", () => {
  it("uses gold only for gold and winner ranks", () => {
    const { container: gold } = render(<Badge rank="winner" />);
    expect(gold.firstElementChild?.className).toMatch(/gold/);
    const { container: plain } = render(<Badge rank="finalist" />);
    expect(plain.firstElementChild?.className).not.toMatch(/gold/);
  });
  it("labels ranks in plain English", () => {
    render(<Badge rank="1st-runner-up" />);
    expect(screen.getByText("1st Runner-up")).toBeInTheDocument();
  });
});

describe("Section", () => {
  it("is a labelled landmark addressable by id", () => {
    render(<Section id="awards" title="Awards"><p>x</p></Section>);
    const region = screen.getByRole("region", { name: "Awards" });
    expect(region).toHaveAttribute("id", "awards");
  });
});
