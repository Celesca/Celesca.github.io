import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { formatThaiDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "บทความเรื่อง AI, Hackathon และงานวิศวกรรมซอฟต์แวร์ โดย Folk",
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <main className="px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-[-0.03em] text-star md:text-6xl">Writing</h1>
        <p className="mt-5 max-w-[52ch] text-lg text-lavender" lang="th">
          บันทึกเรื่อง AI, การแข่ง Hackathon และประสบการณ์ทำงานจริง เขียนเป็นภาษาไทย
        </p>
        <p className="mt-3 text-sm text-dim">
          <a href="/rss.xml" className="underline decoration-line underline-offset-4 hover:text-star">RSS feed</a>
        </p>
        {posts.length === 0 ? (
          <p className="mt-16 text-lavender">First posts are on their way.</p>
        ) : (
          <ul className="mt-16 divide-y divide-line border-y border-line">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`} className="group block py-8" lang="th">
                  <span className="flex flex-wrap items-center gap-x-3 text-sm text-lavender">
                    {formatThaiDate(p.date)}
                    <span className="num text-xs text-dim">{p.readingMinutes} min</span>
                  </span>
                  <span className="mt-2 block text-2xl font-semibold text-star transition-colors group-hover:text-white">{p.title}</span>
                  <span className="mt-2 block text-star/75">{p.description}</span>
                  {p.tags.length > 0 && (
                    <span className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-lavender">#{t}</span>
                      ))}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
