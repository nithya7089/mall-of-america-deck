"use client";

import { motion } from "framer-motion";

type DataPoint = { year: string; index: number };

export function GrowthChart({ data }: { data: DataPoint[] }) {
  const max = Math.max(...data.map((d) => d.index));

  return (
    <div className="flex h-48 items-end gap-3 md:gap-4">
      {data.map((point, i) => (
        <div key={point.year} className="flex flex-1 flex-col items-center gap-2">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: `${(point.index / max) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="w-full min-h-[8px] rounded-t-md bg-gradient-to-t from-amber-600/80 to-amber-300/90"
          />
          <span className="text-xs text-zinc-500">{point.year}</span>
        </div>
      ))}
    </div>
  );
}
