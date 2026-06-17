"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { filters, projects } from "@/lib/data";

export function PortfolioGrid() {
  const [filter, setFilter] = useState("All");
  const filtered = useMemo(
    () => projects.filter((project) => filter === "All" || project.category === filter),
    [filter],
  );

  return (
    <section className="site-shell py-20 sm:py-28">
      <div className="grid gap-8 border-t hairline pt-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted">Portfolio</p>
          <h2 className="mt-5 font-serif text-5xl leading-none text-balance sm:text-7xl">
            Graphics Tycoon&apos;s Masterpieces.
          </h2>
        </div>
        <div className="flex flex-wrap items-start gap-2 lg:justify-end">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`focus-ring border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] transition ${
                filter === item
                  ? "border-gt-accent bg-[var(--gt-accent-soft)] text-gt-white"
                  : "border-white/12 text-gt-muted hover:border-white/35 hover:text-gt-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-12 grid auto-rows-[360px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`${project.span} group relative overflow-hidden border border-white/10 bg-gt-panel`}
            >
              <Image src={project.image} alt={project.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.045]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 transition duration-500 group-hover:translate-y-0 sm:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gt-accent">{project.category}</p>
                <h3 className="mt-2 text-2xl leading-tight sm:text-3xl">{project.title}</h3>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
