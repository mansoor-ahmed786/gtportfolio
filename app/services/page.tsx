import type { Metadata } from "next";
import { ServicesShowcase } from "@/components/services-showcase";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Services | Graphics Tycoon",
  description:
    "Premium brand identity, editorial design, packaging architecture, digital art direction, and motion graphics by Graphics Tycoon.",
};

export default function ServicesPage() {
  return (
    <main className="pt-28">
      <section className="site-shell py-16 sm:py-24">
        <Reveal className="max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted">Services</p>
          <h1 className="mt-6 font-serif text-6xl leading-[0.9] text-balance sm:text-8xl lg:text-9xl">
            Premium design systems, built with exacting discipline.
          </h1>
        </Reveal>
      </section>
      <ServicesShowcase />
    </main>
  );
}
