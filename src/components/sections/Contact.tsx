import { ArrowUpRight } from "@/components/ui/icons";
import { profile } from "@/data/profile";

export function Contact() {
  const links = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    { label: "X", href: profile.links.x },
    { label: "Resume (PDF)", href: profile.resume },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-5 pb-16 pt-24 sm:px-8 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <h2 id="contact-title" className="max-w-[16ch] text-[clamp(2.25rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-star">
          Let&rsquo;s talk under the same sky.
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg text-lavender">For roles, talks, workshops or collaborations, email is the fastest way to reach me.</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block break-all font-display text-2xl font-medium text-star underline decoration-nebula-300/60 decoration-2 underline-offset-[0.25em] transition-colors hover:decoration-star md:text-4xl"
        >
          {profile.email}
        </a>
        <ul className="mt-14 flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-lavender transition-colors hover:border-lavender/50 hover:text-star"
              >
                {l.label} <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
        <footer className="mt-28 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-xs text-dim">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="num">Observed from Bangkok · 13.75° N</span>
        </footer>
      </div>
    </section>
  );
}
