"use client";

import { useEffect, useState } from "react";

/** Photo grid; click a photo to see it full screen, arrows/keys to move through. */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (!["Escape", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.stopImmediatePropagation(); // keep Escape from also closing the project page
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true });
  }, [index, images.length]);

  return (
    <>
      <div className="mt-12 columns-2 gap-3 md:columns-3 md:max-w-[64rem]">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setIndex(i)}
            className="mb-3 block w-full cursor-zoom-in break-inside-avoid"
            aria-label={`Open image ${i + 1} of ${images.length}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={title} loading="lazy" className="block w-full bg-white" />
          </button>
        ))}
      </div>

      {index !== null && (
        <div
          role="dialog"
          aria-label={`${title}, image ${index + 1} of ${images.length}`}
          className="fixed inset-0 flex items-center justify-center p-4 md:p-12"
          style={{ zIndex: 1100, background: "#000", color: "#fff" }}
          onClick={() => setIndex(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[index]}
            alt={title}
            className="max-h-full max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="fixed inset-x-5 top-5 flex justify-between text-[1.15rem] md:inset-x-6 md:top-6">
            <span>
              {index + 1} / {images.length}
            </span>
            <button onClick={() => setIndex(null)} aria-label="Close" title="Close" className="plain-link text-[1.6rem] leading-none">
              ✕
            </button>
          </div>
          {images.length > 1 && (
            <div className="fixed inset-x-5 bottom-5 flex justify-between text-[1.15rem] md:inset-x-6 md:bottom-6">
              <button
                className="plain-link"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((index - 1 + images.length) % images.length);
                }}
              >
                Previous
              </button>
              <button
                className="plain-link"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((index + 1) % images.length);
                }}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
