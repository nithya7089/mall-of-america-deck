"use client";

import { VideoBackground } from "@/components/ui/VideoBackground";
import { PROPERTY } from "@/data/property";
import { motion } from "framer-motion";

type HeroSectionProps = {
  onExplore: () => void;
};

export function HeroSection({ onExplore }: HeroSectionProps) {
  const { hero, stats, name } = PROPERTY;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen snap-start snap-always flex-col justify-end overflow-hidden"
    >
      <VideoBackground
        videoId={hero.videoId}
        poster={hero.poster}
        priority
        overlay="cinematic"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-32 md:px-10 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs font-medium uppercase tracking-[0.4em] text-amber-400"
        >
          {name} · Bloomington, MN
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="mt-4 max-w-4xl font-serif text-5xl font-light leading-[1.05] tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mt-6 max-w-2xl text-lg text-zinc-300 md:text-xl"
        >
          {hero.subhead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4"
        >
          {[
            { label: "Square Feet", value: stats.sqft },
            { label: "Annual Visitors", value: stats.visitors },
            { label: "Stores", value: stats.stores },
            { label: "Consumer Spend", value: stats.annualSpend },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-light text-white md:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          type="button"
          onClick={onExplore}
          className="group mt-12 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-white"
        >
          <span className="h-px w-12 bg-amber-400 transition group-hover:w-20" />
          Explore the opportunity
        </motion.button>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/50 to-white/80" />
      </div>
    </section>
  );
}
