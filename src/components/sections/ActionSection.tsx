"use client";

import { SectionShell } from "@/components/ui/SectionShell";
import { SPONSORSHIP_MODULE } from "@/data/sponsorship-module";
import { PROPERTY } from "@/data/property";
import { motion } from "framer-motion";
import { useState } from "react";

export function ActionSection() {
  const { ctas, tagline } = PROPERTY;
  const [activeCta, setActiveCta] = useState<"lease" | "sponsor" | "events">("lease");

  const ctaMap = {
    lease: ctas.lease,
    sponsor: ctas.sponsor,
    events: ctas.events,
  };

  return (
    <SectionShell id="action" dark={false}>
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-700">Partner With MOA</p>
          <h2 className="mt-4 font-serif text-5xl font-light text-zinc-900 md:text-6xl">
            {tagline}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
            Choose your path. Every conversation starts with clarity on audience, format, and
            commercial outcome.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {(["lease", "sponsor", "events"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveCta(key)}
              className={`rounded-full px-6 py-3 text-sm uppercase tracking-widest transition ${
                activeCta === key
                  ? "bg-zinc-900 text-white"
                  : "border border-zinc-300 text-zinc-600 hover:border-zinc-900"
              }`}
            >
              {ctaMap[key].label}
            </button>
          ))}
        </div>

        <motion.div
          key={activeCta}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-12 max-w-lg rounded-3xl border border-zinc-200 bg-white p-10 text-center shadow-xl"
        >
          <p className="text-sm text-zinc-500">Direct line</p>
          <a
            href={`mailto:${ctaMap[activeCta].email}?subject=${encodeURIComponent(ctaMap[activeCta].label)}`}
            className="mt-2 block font-serif text-2xl text-amber-700 hover:underline"
          >
            {ctaMap[activeCta].email}
          </a>
          <p className="mt-6 text-sm text-zinc-500">
            Typical response within 2 business days · Dedicated account team
          </p>
        </motion.div>

        <div className="mt-24 rounded-3xl bg-zinc-900 p-10 text-white md:p-14">
          <p className="text-xs uppercase tracking-widest text-amber-400">
            Sponsorship Module Preview
          </p>
          <h3 className="mt-2 font-serif text-3xl">{SPONSORSHIP_MODULE.title}</h3>
          <p className="mt-2 text-zinc-400">{SPONSORSHIP_MODULE.subtitle}</p>

          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            {SPONSORSHIP_MODULE.audience.map((a) => (
              <div key={a.label}>
                <p className="text-2xl text-amber-400">{a.metric}</p>
                <p className="text-xs uppercase tracking-wider text-zinc-500">{a.label}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-zinc-500">
            Expandable module · Phase 2 architecture ready
          </p>
        </div>

        <footer className="mt-20 border-t border-zinc-200 pt-10 text-center text-xs text-zinc-500">
          <p>Mall of America® Interactive Sales Deck · Interview Project</p>
          <p className="mt-2">
            Public media & third-party videos used for demonstration. Not affiliated with MOA.
          </p>
        </footer>
      </div>
    </SectionShell>
  );
}
