"use client";

import { SectionShell } from "@/components/ui/SectionShell";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { PROPERTY } from "@/data/property";
import { motion } from "framer-motion";

export function AttractionsSection() {
  const { attractions, venues } = PROPERTY;

  return (
    <SectionShell id="attractions" dark={false}>
      <div className="relative overflow-hidden bg-zinc-100">
        <div className="absolute inset-0 opacity-30">
          <VideoBackground videoId={attractions.videoId} overlay="light" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-800">
            Attractions & Entertainment
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl font-light text-zinc-900 md:text-6xl">
            {attractions.headline}
          </h2>
          <p className="mt-4 text-xl text-zinc-600">{attractions.subhead}</p>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {attractions.venues.map((venue, i) => (
              <motion.article
                key={venue.name}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:shadow-xl"
              >
                <span className="text-4xl">{venue.icon}</span>
                <h3 className="mt-4 font-serif text-2xl text-zinc-900">{venue.name}</h3>
                <p className="mt-2 text-zinc-600">{venue.detail}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-2">
            <VenueCard
              title={venues.performingArts.name}
              capacity={venues.performingArts.capacity}
              uses={venues.performingArts.useCases}
            />
            <VenueCard
              title={venues.exposition.name}
              capacity={venues.exposition.capacity}
              uses={venues.exposition.useCases}
            />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function VenueCard({
  title,
  capacity,
  uses,
}: {
  title: string;
  capacity: string;
  uses: readonly string[];
}) {
  return (
    <div className="rounded-3xl bg-zinc-900 p-8 text-white">
      <p className="text-xs uppercase tracking-widest text-amber-400">Venue Module</p>
      <h3 className="mt-2 font-serif text-2xl">{title}</h3>
      <p className="mt-2 text-zinc-400">{capacity}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {uses.map((u) => (
          <li
            key={u}
            className="rounded-full border border-white/20 px-3 py-1 text-xs text-zinc-300"
          >
            {u}
          </li>
        ))}
      </ul>
    </div>
  );
}
