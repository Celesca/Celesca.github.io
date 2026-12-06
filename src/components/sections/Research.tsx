import { Section } from "@/components/ui/Section";
import { ArrowUpRight } from "@/components/ui/icons";
import { research } from "@/data/research";

export function Research() {
  return (
    <Section id="research" title="Research" lede="Peer-reviewed work that grew out of competition projects.">
      <ul className="divide-y divide-line border-y border-line">
        {research.map((p) => (
          <li key={p.url}>
            <a href={p.url} target="_blank" rel="noreferrer" className="group grid gap-2 py-8 transition-colors md:grid-cols-[10rem_1fr_auto] md:items-baseline md:gap-8">
              <span className="num text-sm text-lavender">{p.venue}</span>
              <span className="font-display text-xl font-medium text-star transition-colors group-hover:text-white md:text-2xl">{p.title}</span>
              <ArrowUpRight className="hidden text-lavender transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:block" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
