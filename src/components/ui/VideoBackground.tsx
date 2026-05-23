"use client";

import { useEffect, useRef, useState } from "react";

type VideoBackgroundProps = {
  videoId: string;
  poster?: string;
  className?: string;
  overlay?: "light" | "dark" | "cinematic";
  muted?: boolean;
  priority?: boolean;
};

export function VideoBackground({
  videoId,
  poster,
  className = "",
  overlay = "cinematic",
  muted = true,
  priority = false,
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(priority);

  useEffect(() => {
    if (priority) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.15, rootMargin: "100px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority]);

  const overlayClass =
    overlay === "light"
      ? "from-white/70 via-white/30 to-transparent"
      : overlay === "dark"
        ? "from-black/85 via-black/50 to-black/30"
        : "from-black/90 via-black/55 to-black/20";

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {poster && !active && (
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${poster})` }}
          aria-hidden
        />
      )}
      {active && (
        <iframe
          title="Background video"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=${muted ? 1 : 0}&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0&modestbranding=1&showinfo=0`}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
          allow="autoplay; encrypted-media"
          loading={priority ? "eager" : "lazy"}
        />
      )}
      <div className={`absolute inset-0 bg-gradient-to-b ${overlayClass}`} />
    </div>
  );
}
