"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { src: string; alt: string; width: number; height: number };

const INTERVAL_MS = 5000;

/**
 * Crossfading image slideshow with the same green offset frame as FramedImage.
 * Auto-advances every 5 s, pauses on hover/focus, and stays still for reduced-motion users.
 */
export default function HeroSlideshow({ slides }: { slides: readonly Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const first = slides[0];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-brand sm:translate-x-4 sm:translate-y-4" aria-hidden />
      <div
        className="relative overflow-hidden rounded-lg shadow-xl"
        style={{ aspectRatio: `${first.width} / ${first.height}` }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Photos of our trucks"
      >
        {slides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
            aria-hidden={i !== index}
            className={`object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-linear-to-t from-black/50 to-transparent pt-10 pb-4">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${slides.length}`}
              aria-current={i === index ? "true" : undefined}
              className="grid size-6 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-brand" : "w-1.5 bg-white/70 hover:bg-white"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
