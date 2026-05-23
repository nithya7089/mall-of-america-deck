"use client";

import { SectionShell } from "@/components/ui/SectionShell";
import { StatCard } from "@/components/ui/StatCard";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { PROPERTY } from "@/data/property";

export function WhySection() {
  const { why, location, region } = PROPERTY;

  return (
    <SectionShell id="why">
      <div className="relative min-h-screen">
        <div className="absolute inset-0 md:left-1/2">
          <VideoBackground videoId={why.videoId} overlay="dark" />
        </div>

        <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-28 md:grid-cols-2 md:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-amber-400">
              Why This Property
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight md:text-6xl">
              {location}
              <span className="block text-zinc-500">{region}</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-zinc-400">{why.narrative}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {why.bullets.map((bullet, i) => (
              <StatCard
                key={bullet.label}
                label={bullet.label}
                value={bullet.value}
                detail={bullet.detail}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
