import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  /** One plain sentence under the heading. */
  lede?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, title, lede, className = "", children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={`relative scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-12 max-w-3xl md:mb-16">
          <h2 id={titleId} className="text-3xl font-medium text-star sm:text-4xl md:text-5xl">
            {title}
          </h2>
          {lede && <p className="mt-4 max-w-[62ch] text-lg text-lavender">{lede}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
