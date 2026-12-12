import { Section } from "@/components/ui/Section";
import { talks } from "@/data/talks";

export function Speaking() {
  return (
    <Section id="speaking" title="Speaking & community" lede="Lectures, tech talks and organizing — sharing what I learn with Thai students and developers.">
      <ul className="grid gap-x-12 md:grid-cols-2">
        {talks.map((t) => (
          <li key={`${t.title}-${t.date}`} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-5">
            <span className="num pt-0.5 text-sm text-dim">{t.date.slice(0, 7)}</span>
            <span>
              <span className="block font-medium text-star">{t.title}</span>
              <span className="text-sm text-lavender">{t.role}{t.org ? ` · ${t.org}` : ""}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
