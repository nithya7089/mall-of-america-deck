"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
};

export function SectionShell({
  id,
  children,
  className = "",
  dark = true,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`relative min-h-screen scroll-mt-0 snap-start snap-always ${
        dark ? "bg-zinc-950 text-white" : "bg-zinc-50 text-zinc-900"
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
}
