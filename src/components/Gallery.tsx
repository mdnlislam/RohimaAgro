"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import type { Photo } from "@/config/site";

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="columns-2 gap-4 md:columns-3">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setIndex(i)}
            className="group relative mb-4 block w-full overflow-hidden rounded-2xl bg-sand"
          >
            <Image
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              sizes="(min-width: 768px) 33vw, 50vw"
              className="h-auto w-full transition duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm text-white opacity-0 transition group-hover:opacity-100">
              {p.alt}
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
        >
          <div className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <p className="mt-3 text-center text-sm text-white/90">{current.alt}</p>
          </div>
          <button type="button" onClick={close} aria-label="বন্ধ করুন" className="absolute right-4 top-4 h-11 w-11 rounded-full bg-white/15 text-xl text-white hover:bg-white/25">✕</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="আগের ছবি" className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 text-2xl text-white hover:bg-white/25">‹</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="পরের ছবি" className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 text-2xl text-white hover:bg-white/25">›</button>
        </div>
      )}
    </>
  );
}
