"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Props = {
  pages: string[];
  title: string;
  /** "single": each image is one page (shown two-up like an open book);
   *  "spread": each image after the cover is already a two-page spread. */
  layout?: "single" | "spread";
};

/**
 * Reads a document like a book: cover on its own, then open spreads.
 * Turn pages by swiping, clicking the left/right page, the arrows, or the
 * keyboard (← →). One page at a time on narrow screens.
 */
export default function BookViewer({ pages, title, layout = "single" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const [view, setView] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // group page images into what is visible at once
  const views = useMemo(() => {
    if (layout === "spread" || narrow) return pages.map((p) => [p]);
    const v: string[][] = [[pages[0]]];
    for (let i = 1; i < pages.length; i += 2) v.push(pages.slice(i, i + 2));
    return v;
  }, [pages, layout, narrow]);

  const last = views.length - 1;
  const current = Math.min(view, last);

  const go = useCallback(
    (step: 1 | -1) => {
      setDir(step);
      setView((v) => Math.max(0, Math.min(last, Math.min(v, last) + step)));
    },
    [last],
  );

  // keyboard: arrows turn pages while the book is on screen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const r = rootRef.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // preload the neighbouring spreads so turning feels instant
  useEffect(() => {
    for (const v of [views[current + 1], views[current - 1]]) v?.forEach((src) => (new Image().src = src));
  }, [current, views]);

  const fullscreen = () => {
    const el = rootRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  };

  const shown = views[current];
  const pageLabel =
    layout === "spread" || narrow
      ? `${current + 1} / ${views.length}`
      : current === 0
        ? `1 / ${pages.length}`
        : `${current * 2}–${Math.min(current * 2 + 1, pages.length)} / ${pages.length}`;

  return (
    <div
      ref={rootRef}
      className="book mt-12 select-none md:max-w-[64rem] [&:fullscreen]:flex [&:fullscreen]:flex-col [&:fullscreen]:justify-center [&:fullscreen]:bg-[#241326] [&:fullscreen]:p-6"
      aria-roledescription="book"
      aria-label={title}
    >
      <div
        className="relative flex touch-pan-y items-center justify-center"
        style={{ perspective: "1800px" }}
        onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
        onPointerUp={(e) => {
          const s = swipe.current;
          swipe.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
        }}
      >
        <div
          key={`${current}-${narrow}`}
          className={`flex max-h-[78vh] shadow-[0_12px_40px_rgba(36,19,38,0.28)] ${dir === 1 ? "book-turn-next" : "book-turn-prev"}`}
        >
          {shown.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(shown.length === 2 ? (i === 0 ? -1 : 1) : 1)}
              className={`relative block bg-white ${shown.length === 2 ? "max-w-[50%]" : "max-w-full"}`}
              aria-label={i === 0 && shown.length === 2 ? "Previous page" : "Next page"}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${title}, page`} draggable={false} className="block h-auto max-h-[78vh] w-auto max-w-full object-contain" />
              {/* soft gutter shadow where the two pages meet */}
              {shown.length === 2 && (
                <span
                  aria-hidden
                  className={`pointer-events-none absolute inset-y-0 w-8 ${
                    i === 0 ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r"
                  } from-black/15 to-transparent`}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-[1rem] [.book:fullscreen_&]:text-white">
        <button onClick={() => go(-1)} disabled={current === 0} className="plain-link disabled:opacity-30">
          ← Previous
        </button>
        <span className="tabular-nums">{pageLabel}</span>
        <span className="flex gap-6">
          <button onClick={fullscreen} className="plain-link">
            Full screen
          </button>
          <button onClick={() => go(1)} disabled={current === last} className="plain-link disabled:opacity-30">
            Next →
          </button>
        </span>
      </div>
    </div>
  );
}
