import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Portfolio | Graphics Tycoon",
  description:
    "Explore branding, digital art, motion, and typography masterpieces from Graphics Tycoon.",
};

export default function PortfolioPage() {
  return (
    <main className="pt-28">
      <section className="site-shell py-16 sm:py-24">
        <Reveal className="max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted">Case Studies</p>
          <h1 className="mt-6 font-serif text-6xl leading-[0.9] text-balance sm:text-8xl lg:text-9xl">
            Curated work for brands with uncommon standards.
          </h1>
        </Reveal>
      </section>
      <PortfolioGrid />
    </main>
  );
}
