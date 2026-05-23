"use client";

import { SectionShell } from "@/components/ui/SectionShell";
import { PROPERTY } from "@/data/property";
import { motion } from "framer-motion";
import Image from "next/image";

export function LuxurySection() {
  const { luxury } = PROPERTY;

  return (
    <SectionShell id="luxury">
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-28 md:grid-cols-2 md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative aspect-[3/4] overflow-hidden rounded-sm"
        >
          <Image
            src={luxury.image}
            alt="Luxury retail environment"
            fill
            className="object-cover"
            sizes="50vw"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <p className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.3em] text-amber-400">
            AI-enhanced visual · production asset placeholder
          </p>
        </motion.div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-amber-400">Luxury</p>
          <h2 className="mt-4 font-serif text-5xl font-light md:text-6xl">
            {luxury.headline}
          </h2>
          <p className="mt-2 text-xl text-zinc-400">{luxury.subhead}</p>
          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            {luxury.positioning}
          </p>

          <ul className="mt-12 space-y-4 border-t border-white/10 pt-10">
            {luxury.brands.map((brand, i) => (
              <motion.li
                key={brand}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between border-b border-white/5 pb-4 text-lg font-light"
              >
                <span>{brand}</span>
                <span className="text-amber-400/60">→</span>
              </motion.li>
            ))}
          </ul>

          <button
            type="button"
            className="mt-10 rounded-full border border-amber-400/60 px-8 py-3 text-sm uppercase tracking-widest text-amber-400 transition hover:bg-amber-400/10"
          >
            Luxury leasing inquiry
          </button>
        </div>
      </div>
    </SectionShell>
  );
}
