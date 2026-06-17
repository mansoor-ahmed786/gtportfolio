"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { processSteps, services } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section className="site-shell py-20 sm:py-28">
      <Reveal className="grid gap-6 border-t hairline pt-8 lg:grid-cols-[0.72fr_1.28fr]">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted">Services</p>
        <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
          Expert capabilities for brands that demand visual authority.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="border-t hairline">
          {services.map((service, index) => (
            <button
              key={service.title}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="focus-ring group grid w-full gap-4 border-b hairline py-7 text-left transition sm:grid-cols-[96px_1fr] sm:py-9"
            >
              <span
                className={`font-serif text-5xl leading-none transition sm:text-6xl ${
                  active === index ? "text-gt-accent" : "text-zinc-700 group-hover:text-gt-white"
                }`}
              >
                {service.number}
              </span>
              <span>
                <span className="block text-2xl leading-tight text-gt-white sm:text-4xl">{service.title}</span>
                <span className="mt-3 block max-w-2xl text-sm leading-7 text-gt-muted sm:text-base">
                  {service.summary}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="sticky top-28 h-[460px] overflow-hidden border border-white/10 bg-gt-panel">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image src={current.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-black/20" />
              <p className="absolute bottom-5 left-5 right-5 font-mono text-[11px] uppercase tracking-[0.24em] text-white/80">
                {current.title}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Reveal className="mt-16 grid gap-3 border-y hairline py-6 sm:grid-cols-4">
        {processSteps.map((step, index) => (
          <div key={step} className="flex items-center gap-4">
            <span className="font-mono text-xs text-gt-accent">0{index + 1}</span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-300">{step}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
