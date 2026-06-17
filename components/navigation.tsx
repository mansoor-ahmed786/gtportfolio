"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex h-16 w-full max-w-[1680px] items-center justify-between border border-white/10 bg-gt-black/72 px-4 backdrop-blur-2xl sm:px-6"
        aria-label="Main navigation"
      >
        <Link href="/" className="focus-ring font-serif text-xl leading-none tracking-[0.01em] sm:text-2xl">
          Graphics Tycoon
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] transition ${
                  active ? "text-gt-white" : "text-gt-muted hover:text-gt-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <Link
          href="#contact"
          className="focus-ring border border-white/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gt-white transition hover:border-gt-accent hover:bg-[var(--gt-accent-soft)] sm:px-5 sm:text-[11px]"
        >
          Let&apos;s Talk
        </Link>
      </motion.nav>
    </header>
  );
}
