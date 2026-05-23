"use client";

import { NAV_SECTIONS, type SectionId } from "@/data/property";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

type DeckNavProps = {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
};

export function DeckNav({ activeSection, onNavigate }: DeckNavProps) {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-black/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <button
            type="button"
            onClick={() => onNavigate("hero")}
            className="text-left"
          >
            <span className="block text-[10px] font-medium uppercase tracking-[0.35em] text-amber-400">
              Sales Deck
            </span>
            <span className="font-serif text-lg tracking-wide text-white">
              Mall of America
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  activeSection === item.id
                    ? "text-amber-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-3 right-3 h-px bg-amber-400"
                  />
                )}
              </button>
            ))}
            <Link
              href="/events"
              className="ml-4 rounded-full border border-amber-400/50 px-4 py-2 text-xs font-medium uppercase tracking-wider text-amber-400 transition hover:bg-amber-400/10"
            >
              Events Module →
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 lg:hidden"
            aria-label="Toggle navigation"
          >
            <span className="flex flex-col gap-1">
              <span className="block h-px w-4 bg-white" />
              <span className="block h-px w-4 bg-white" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-0 z-40 bg-black/95 pt-24 lg:hidden"
          >
            <nav className="flex flex-col gap-2 px-8">
              {NAV_SECTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setExpanded(false);
                  }}
                  className={`border-b border-white/10 py-4 text-left text-2xl font-light ${
                    activeSection === item.id ? "text-amber-400" : "text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Link
                href="/events"
                onClick={() => setExpanded(false)}
                className="mt-4 text-lg text-amber-400"
              >
                Events Module →
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <aside className="fixed bottom-8 left-1/2 z-40 hidden -translate-x-1/2 md:block lg:hidden">
        <div className="flex gap-1 rounded-full border border-white/10 bg-black/60 px-3 py-2 backdrop-blur-xl">
          {NAV_SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-label={item.label}
              className={`h-2 w-2 rounded-full transition-all ${
                activeSection === item.id
                  ? "w-6 bg-amber-400"
                  : "bg-zinc-600 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>
      </aside>
    </>
  );
}
