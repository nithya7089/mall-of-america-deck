"use client";

import { SectionShell } from "@/components/ui/SectionShell";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { PROPERTY } from "@/data/property";
import { motion } from "framer-motion";

export function DiningSection() {
  const { dining } = PROPERTY;

  return (
    <SectionShell id="dining">
      <div className="relative min-h-screen overflow-hidden">
        <VideoBackground videoId={dining.videoId} overlay="cinematic" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-28 md:px-10">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-400">
            Dining & Lifestyle
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl font-light md:text-7xl">
            {dining.headline}
          </h2>
          <p className="mt-4 text-xl text-zinc-300">{dining.subhead}</p>
          <p className="mt-6 max-w-xl text-lg text-zinc-400">{dining.pitch}</p>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {dining.categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="rounded-2xl border border-white/10 bg-black/40 p-8 backdrop-blur-md"
              >
                <p className="font-serif text-4xl text-amber-400">{cat.count}</p>
                <p className="mt-2 text-sm uppercase tracking-widest text-zinc-400">
                  {cat.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
