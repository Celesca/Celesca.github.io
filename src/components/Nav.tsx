"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const LINKS = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#research", label: "Research" },
  { href: "/#awards", label: "Awards" },
  { href: "/blog/", label: "Blog" },
];

export function Nav() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,padding] duration-500 ease-out-expo ${
        compact ? "border-b border-line bg-sky-950/80 py-3 backdrop-blur-md" : "border-b border-transparent py-5"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="font-display text-sm font-semibold tracking-tight text-star">
          {profile.nickname}<span className="text-lavender">.</span>
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          {LINKS.map((l) => (
            <li key={l.href} className={l.label === "Blog" ? "" : "hidden md:block"}>
              <Link href={l.href} className="rounded-full px-3 py-1.5 text-lavender transition-colors hover:text-star">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/#contact" className="ml-1 rounded-full border border-lavender/40 px-4 py-1.5 font-medium text-star transition-colors hover:border-star">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
