import type { ElementType, ReactNode } from "react";

interface GlassCardProps {
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
}

/** A log plate: night-tinted surface with a hairline edge. No blur, no glow. */
export function GlassCard({ as = "div", className = "", children }: GlassCardProps) {
  const Tag = as as ElementType;
  return (
    <Tag
      className={`rounded-xl border border-line bg-sky-900/60 p-6 shadow-[0_18px_40px_-24px_rgb(0_0_0_/_0.8)] transition-colors duration-300 ease-out-expo hover:border-lavender/35 ${className}`}
    >
      {children}
    </Tag>
  );
}
