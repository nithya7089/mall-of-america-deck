"use client";

import { motion } from "framer-motion";

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  delay?: number;
};

export function StatCard({ label, value, detail, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay }}
      className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-colors hover:border-amber-400/40 hover:bg-white/8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-400/90">
        {label}
      </p>
      <p className="mt-2 font-serif text-4xl font-light tracking-tight text-white md:text-5xl">
        {value}
      </p>
      {detail && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{detail}</p>
      )}
    </motion.div>
  );
}
