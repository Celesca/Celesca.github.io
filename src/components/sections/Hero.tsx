import { awards } from "@/data/awards";
import { countWins } from "@/data/derive";
import { profile } from "@/data/profile";
import { research } from "@/data/research";
import { ArrowDown, ArrowUpRight } from "@/components/ui/icons";

export function Hero() {
  const wins = countWins(awards);
  return (
    <section id="about" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-16 pt-32 sm:px-8 md:pb-24">
      <div className="mx-auto grid w-full max-w-6xl items-end gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="num mb-6 text-sm text-lavender">
            13.7563° N, 100.5018° E <span className="text-dim">·</span> {profile.location}
          </p>
          <h1 id="hero-title" className="max-w-[12ch] text-[clamp(1.85rem,8.4vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-star">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-[46ch] text-xl text-star/90 md:text-2xl">
            AI Engineer at SCB, tech evangelist, and Gold Medalist of Super AI Engineer Season 5.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-lavender">
            <li><span className="num text-gold">{wins}</span> podium finishes</li>
            <li><span className="num text-star">{research.length}</span> published papers</li>
            <li>Computer Engineering, KMUTT</li>
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={profile.resume}
              className="inline-flex items-center gap-2 rounded-full bg-star px-6 py-3 text-sm font-semibold text-sky-950 transition-[background-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-white"
            >
              Download resume <ArrowUpRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-lavender/40 px-6 py-3 text-sm font-semibold text-star transition-colors duration-300 hover:border-star hover:bg-star/5"
            >
              Contact me
            </a>
          </div>
        </div>
        <figure className="hidden w-56 md:block lg:w-64">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, placeholder photo */}
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.nickname}`}
            width={256}
            height={320}
            className="aspect-[4/5] w-full rounded-2xl border border-line object-cover shadow-[0_30px_60px_-30px_rgb(106_61_240_/_0.6)]"
          />
          <figcaption className="num mt-3 text-xs text-dim">Plate I — {profile.nickname}, Bangkok</figcaption>
        </figure>
      </div>
      <a href="#highlights" className="mx-auto mt-16 inline-flex items-center gap-2 text-sm text-dim transition-colors hover:text-star">
        Scroll the log <ArrowDown />
      </a>
    </section>
  );
}
