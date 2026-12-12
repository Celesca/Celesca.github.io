import type { MDXComponents } from "mdx/types";

/** Prose for Thai posts. Headings stay in the body family so Thai renders with Plex Sans Thai. */
export const mdxComponents: MDXComponents = {
  h2: (p) => <h2 className="mt-14 font-thai text-2xl font-semibold tracking-normal text-star md:text-3xl" {...p} />,
  h3: (p) => <h3 className="mt-10 font-thai text-xl font-semibold tracking-normal text-star" {...p} />,
  p: (p) => <p className="mt-5 text-[1.075rem] text-star/85" {...p} />,
  a: (p) => <a className="text-star underline decoration-nebula-300/60 underline-offset-4 hover:decoration-star" {...p} />,
  ul: (p) => <ul className="mt-5 list-disc space-y-2 pl-6 text-star/85 marker:text-lavender" {...p} />,
  ol: (p) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-star/85 marker:text-lavender" {...p} />,
  strong: (p) => <strong className="font-semibold text-star" {...p} />,
  blockquote: (p) => <blockquote className="mt-6 border-l border-lavender/50 pl-5 text-lavender" {...p} />,
  hr: () => <hr className="my-12 border-line" />,
};
