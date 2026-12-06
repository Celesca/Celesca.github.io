import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import type { PostMeta } from "@/lib/posts";

const thaiDate = new Intl.DateTimeFormat("th-TH", { dateStyle: "long" });

export function BlogTeaser({ posts }: { posts: PostMeta[] }) {
  return (
    <Section id="blog" title="Writing" lede="Notes on AI, hackathons and engineering — written in Thai.">
      {posts.length === 0 ? (
        <p className="text-lavender">First posts are on their way.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}/`} className="group grid gap-2 py-7 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-8">
                <span className="text-sm text-lavender" lang="th">{thaiDate.format(new Date(p.date))}</span>
                <span lang="th">
                  <span className="block text-xl font-semibold text-star transition-colors group-hover:text-white">{p.title}</span>
                  <span className="mt-1 block text-star/75">{p.description}</span>
                </span>
                <span className="num text-xs text-dim">{p.readingMinutes} min</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href="/blog/" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-star underline decoration-lavender/50 hover:decoration-star">
        All posts <ArrowRight />
      </Link>
    </Section>
  );
}
