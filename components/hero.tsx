"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 28 });
  const imageX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  return (
    <section
      className="site-shell min-h-screen pt-28 sm:pt-32"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      <div className="grid min-h-[calc(100vh-8rem)] items-end gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="pb-10 sm:pb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted"
          >
            Premium Design Studio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-5xl font-serif text-[clamp(3.8rem,11vw,11rem)] leading-[0.83] text-balance"
          >
            Graphics Tycoon — Visual Excellence by Zeeshan.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 max-w-xl text-lg leading-8 text-zinc-300 sm:text-xl"
          >
            15+ Years of Crafting Iconic Designs.
          </motion.p>
        </div>
        <motion.div
          style={{ x: imageX, y: imageY }}
          className="relative min-h-[420px] overflow-hidden border border-white/10 bg-gt-panel sm:min-h-[58vh] lg:min-h-[74vh]"
        >
          <Image
            src="/work/hero-gallery.png"
            alt="Premium design artifacts arranged in a dark gallery setting"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(11,11,11,0.35))]" />
          <div className="absolute bottom-0 left-0 right-0 grid grid-cols-3 border-t border-white/15 bg-black/35 backdrop-blur-md">
            {["Grid", "Type", "Finish"].map((item) => (
              <div key={item} className="border-r border-white/10 p-4 last:border-r-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gt-muted">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
