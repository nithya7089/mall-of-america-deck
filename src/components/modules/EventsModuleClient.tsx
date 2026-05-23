"use client";

import { EVENTS_MODULE } from "@/data/events-module";
import { motion } from "framer-motion";

export function EventsModuleClient() {
  const { title, subtitle, intro, tiers, pastEvents, bookingSteps, cta } =
    EVENTS_MODULE;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:px-10 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/30 via-zinc-950 to-zinc-950" />
        <div className="relative mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-400">Phase 2 Module</p>
          <h1 className="mt-4 font-serif text-5xl font-light md:text-7xl">{title}</h1>
          <p className="mt-4 text-xl text-zinc-400">{subtitle}</p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-300">{intro}</p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20 md:px-10">
        <h2 className="font-serif text-3xl font-light">Partnership Tiers</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.article
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-3xl border p-8 ${
                i === 1
                  ? "border-amber-400/60 bg-amber-400/5"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <p className="text-xs uppercase tracking-widest text-amber-400">{tier.name}</p>
              <p className="mt-2 text-2xl font-light">{tier.reach}</p>
              <ul className="mt-6 space-y-2 text-sm text-zinc-400">
                {tier.includes.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-6 text-sm text-zinc-500">
                Ideal for: {tier.ideal}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/5 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-light">Past Highlights</h2>
          <div className="mt-12 space-y-4">
            {pastEvents.map((event, i) => (
              <motion.div
                key={event.name}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-950/80 p-6 md:flex-row md:items-center"
              >
                <div>
                  <p className="text-xs text-amber-400">
                    {event.year} · {event.type}
                  </p>
                  <h3 className="mt-1 font-serif text-xl">{event.name}</h3>
                </div>
                <p className="text-sm text-zinc-400">{event.impact}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 md:px-10">
        <h2 className="font-serif text-3xl font-light">Booking Process</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {bookingSteps.map((step, i) => (
            <li key={step} className="relative">
              <span className="font-serif text-5xl text-amber-400/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{step}</p>
            </li>
          ))}
        </ol>

        <a
          href={`mailto:${cta.email}?subject=${encodeURIComponent("Event Proposal Request")}`}
          className="mt-16 inline-flex rounded-full bg-amber-400 px-10 py-4 text-sm font-semibold uppercase tracking-widest text-black transition hover:bg-amber-300"
        >
          {cta.label}
        </a>
      </section>
    </div>
  );
}
