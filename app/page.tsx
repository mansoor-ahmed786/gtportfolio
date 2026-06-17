import Image from "next/image";
import { Hero } from "@/components/hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { Reveal } from "@/components/reveal";
import { ServicesShowcase } from "@/components/services-showcase";
import { testimonials, timeline } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesShowcase />
      <PortfolioGrid />
      <AboutTimeline />
      <Philosophy />
    </main>
  );
}

function AboutTimeline() {
  return (
    <section className="site-shell py-20 sm:py-28">
      <Reveal className="grid gap-8 border-t hairline pt-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted">About Zeeshan</p>
          <h2 className="mt-5 font-serif text-5xl leading-none text-balance sm:text-7xl">
            15+ years of design judgment, sharpened under pressure.
          </h2>
        </div>
        <div className="grid gap-4">
          {timeline.map((item) => (
            <article key={item.year} className="grid gap-4 border-b hairline pb-6 sm:grid-cols-[120px_1fr]">
              <p className="font-serif text-4xl text-gt-accent">{item.year}</p>
              <div>
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-2 max-w-2xl leading-7 text-gt-muted">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
      <Reveal className="mt-14 grid gap-4 sm:grid-cols-3">
        {["Major corporate clients", "Global award recognition", "Gallery-grade production finish"].map((item) => (
          <div key={item} className="border border-white/10 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-300">{item}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="site-shell py-20 sm:py-28">
      <div className="grid gap-8 border-y hairline py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted">Philosophy</p>
          <blockquote className="mt-6 font-serif text-5xl leading-[0.98] text-balance sm:text-7xl">
            “Design is intelligence made visible.”
          </blockquote>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-300">
            Zeeshan&apos;s work is built on restraint, contrast, hierarchy, and the belief that a brand should feel inevitable before it feels decorative.
          </p>
        </Reveal>
        <Reveal delay={0.12} className="relative min-h-[420px] overflow-hidden border border-white/10">
          <Image src="/work/portfolio-gallery.png" alt="Curated graphic design gallery wall" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </Reveal>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <Reveal key={item.name} delay={index * 0.08} className="border border-white/10 p-6">
            <p className="min-h-32 text-xl leading-8 text-zinc-200">“{item.quote}”</p>
            <div className="mt-8 border-t hairline pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-gt-white">{item.name}</p>
              <p className="mt-1 text-sm text-gt-muted">{item.role}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
