"use client";

import { SectionShell } from "@/components/ui/SectionShell";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { PROPERTY } from "@/data/property";
import Link from "next/link";
import { motion } from "framer-motion";

export function EventsSection() {
  const { events } = PROPERTY;

  return (
    <SectionShell id="events">
      <div className="relative min-h-screen">
        <VideoBackground videoId={events.videoId} overlay="cinematic" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-400">
              Events & Platform
            </p>
            <h2 className="mt-4 font-serif text-5xl font-light md:text-6xl">
              {events.headline}
            </h2>
            <p className="mt-4 text-xl text-zinc-300">{events.subhead}</p>
          </div>

          <ul className="mt-12 max-w-xl space-y-3 text-zinc-300">
            {events.capabilities.map((cap) => (
              <li key={cap} className="flex gap-3 text-lg">
                <span className="text-amber-400">—</span>
                {cap}
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {events.highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <p className="text-xs text-amber-400">{h.year}</p>
                <h3 className="mt-2 font-serif text-xl">{h.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{h.attendance}</p>
              </motion.div>
            ))}
          </div>

          <Link
            href="/events"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-black transition hover:bg-amber-300"
          >
            Open Events Module
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </SectionShell>
  );
}
