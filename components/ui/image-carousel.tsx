"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { GalleryItem } from "@/lib/media";

type ImageCarouselProps = {
  items: GalleryItem[];
  autoAdvanceMs?: number;
};

export function ImageCarousel({
  items,
  autoAdvanceMs = 8000,
}: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (n: number) => {
      setIndex(((n % items.length) + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    if (reduceMotion || items.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, autoAdvanceMs);
    return () => window.clearInterval(id);
  }, [autoAdvanceMs, items.length, reduceMotion]);

  const item = items[index];
  if (!item) return null;

  return (
    <div
      className="group relative overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-brand-navy shadow-2xl shadow-brand-navy/15"
      aria-roledescription="carousel"
      aria-label="Work showcase gallery"
    >
      <div className="relative aspect-[16/10] sm:aspect-[21/9]">
        {items.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 80vw"
              priority={i === 0}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
            {item.title}
          </p>
          <p className="mt-2 max-w-2xl text-lg font-semibold text-white sm:text-xl">
            {item.caption}
          </p>
        </div>
      </div>

      {items.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-brand-navy/50 p-2.5 text-white opacity-0 backdrop-blur-md transition hover:bg-brand-navy/70 focus-visible:opacity-100 group-hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-brand-navy/50 p-2.5 text-white opacity-0 backdrop-blur-md transition hover:bg-brand-navy/70 focus-visible:opacity-100 group-hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
          <div className="absolute right-6 top-6 flex gap-1.5" aria-hidden>
            {items.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-brand-red" : "w-1.5 bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}