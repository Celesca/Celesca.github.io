import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Sans_Thai, JetBrains_Mono, Unbounded } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Starfield } from "@/components/motion/Starfield";
import { Nav } from "@/components/Nav";
import { profile } from "@/data/profile";
import "./globals.css";

const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], display: "swap" });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://celesca.github.io"),
  title: { default: `${profile.name} — ${profile.title}`, template: `%s — ${profile.nickname}` },
  description: profile.summary,
  openGraph: { type: "website", siteName: profile.name },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${hanken.variable} ${jetbrains.variable} ${plexThai.variable} antialiased`}
    >
      <body>
        <div aria-hidden="true" className="sky" />
        <Starfield />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-star focus:px-4 focus:py-2 focus:text-sky-950">
          Skip to content
        </a>
        <Nav />
        <MotionProvider>
          <div id="main">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
