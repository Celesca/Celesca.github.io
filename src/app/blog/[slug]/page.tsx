import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { mdxComponents } from "@/components/mdx/components";
import { ArrowRight } from "@/components/ui/icons";
import { getAllPosts, getPost } from "@/lib/posts";
import { formatThaiDate } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, locale: "th_TH" },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  return (
    <main className="px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      <article lang="th" className="mx-auto max-w-[70ch]">
        <Link href="/blog/" className="inline-flex items-center gap-2 text-sm text-lavender hover:text-star" lang="en">
          <ArrowRight className="rotate-180" /> All posts
        </Link>
        <header className="mt-10 border-b border-line pb-10">
          <p className="flex flex-wrap items-center gap-x-3 text-sm text-lavender">
            <time dateTime={post.date}>{formatThaiDate(post.date)}</time>
            <span className="num text-xs text-dim">{post.readingMinutes} min read</span>
          </p>
          <h1 className="mt-4 font-thai text-3xl font-semibold leading-[1.35] tracking-normal text-star md:text-[2.6rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-lavender">{post.description}</p>
        </header>
        <div className="post-body">
          <MDXRemote
            source={post.body}
            components={mdxComponents}
            options={{ mdxOptions: { rehypePlugins: [[rehypePrettyCode, { theme: "tokyo-night", keepBackground: false }]] } }}
          />
        </div>
      </article>
    </main>
  );
}
