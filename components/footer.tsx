"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer id="contact" className="site-shell border-t hairline pb-8 pt-16 sm:pt-24">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-gt-muted">Contact</p>
          <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.95] text-balance sm:text-7xl lg:text-8xl">
            Let&apos;s create something iconic with Graphics Tycoon.
          </h2>
        </div>
        <form className="grid gap-4" aria-label="Contact form">
          {["Name", "Email", "Project ambition"].map((label) => (
            <label key={label} className="group relative block border-b border-white/15 py-4">
              <span className="pointer-events-none absolute left-0 top-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gt-muted transition group-focus-within:text-gt-accent">
                {label}
              </span>
              {label === "Project ambition" ? (
                <textarea
                  rows={4}
                  required
                  className="mt-6 w-full resize-none bg-transparent text-lg outline-none placeholder:text-transparent"
                  placeholder={label}
                />
              ) : (
                <input
                  required
                  type={label === "Email" ? "email" : "text"}
                  className="mt-6 w-full bg-transparent text-lg outline-none placeholder:text-transparent invalid:[&:not(:placeholder-shown)]:text-red-300"
                  placeholder={label}
                />
              )}
            </label>
          ))}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="focus-ring mt-4 border border-gt-accent bg-gt-accent px-6 py-4 font-mono text-xs uppercase tracking-[0.24em] text-white"
          >
            Begin the Conversation
          </motion.button>
        </form>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t hairline pt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-gt-muted">
        <p>Graphics Tycoon by Zeeshan</p>
        <div className="flex gap-5">
          {["Behance", "Dribbble", "LinkedIn"].map((item) => (
            <motion.a key={item} href="#" whileHover={{ y: -3 }} className="focus-ring hover:text-gt-white">
              {item}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
