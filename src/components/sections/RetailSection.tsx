"use client";

import { GrowthChart } from "@/components/ui/GrowthChart";
import { SectionShell } from "@/components/ui/SectionShell";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { PROPERTY } from "@/data/property";
import { motion } from "framer-motion";
import Image from "next/image";

export function RetailSection() {
  const { retail } = PROPERTY;

  return (
    <SectionShell id="retail" dark={false}>
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-amber-700">Retail</p>
            <h2 className="mt-4 font-serif text-4xl font-light text-zinc-900 md:text-5xl">
              {retail.headline}
            </h2>
            <p className="mt-6 text-lg text-zinc-600">{retail.pitch}</p>

            <div className="mt-10">
              <p className="mb-4 text-xs uppercase tracking-widest text-zinc-500">
                Foot traffic index (rebound & growth)
              </p>
              <GrowthChart data={[...retail.growth]} />
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-900">
            <VideoBackground
              videoId={retail.videoId}
              overlay="dark"
              className="rounded-3xl"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <p className="text-center text-xs uppercase tracking-[0.3em] text-zinc-500">
            Anchor & flagship ecosystem
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {retail.tenants.map((tenant) => (
              <span
                key={tenant}
                className="rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 shadow-sm"
              >
                {tenant}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            {
              src: "https://images.unsplash.com/photo-1441984904996-e0b6a6870d5a?w=800&q=80",
              alt: "Retail floor energy",
            },
            {
              src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
              alt: "Flagship storefront",
            },
            {
              src: "https://images.unsplash.com/photo-1528698820591-e094abcfbf23?w=800&q=80",
              alt: "Shopper experience",
            },
          ].map((img) => (
            <div
              key={img.alt}
              className="relative aspect-[16/10] overflow-hidden rounded-2xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
