import { Awards } from "@/components/sections/Awards";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { Projects } from "@/components/sections/Projects";
import { Research } from "@/components/sections/Research";
import { Speaking } from "@/components/sections/Speaking";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <Experience />
      <Projects />
      <Research />
      <Speaking />
      <Awards />
      <BlogTeaser posts={getAllPosts()} />
      <Contact />
    </main>
  );
}
