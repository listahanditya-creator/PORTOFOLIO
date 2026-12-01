"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, PortfolioItem } from "@/data/portfolio";
import Gallery from "@/components/Gallery";
import LinkCard from "@/components/LinkCard";

// note colours from the palette
const NOTE_COLORS = ["#ff4433", "#f7962f", "#a0122f", "#5e4a33"];
const colorOf = (i: number) => NOTE_COLORS[i % NOTE_COLORS.length];

type Pos = { x: number; y: number }; // px, top-left of the note

// small seeded random so the first layout is the same on every visit
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Spread notes over the whole board: each note goes where it is farthest from the others. */
function spread(n: number, w: number, h: number, noteW: number, noteH: number, rand: () => number): Pos[] {
  const out: Pos[] = [];
  const maxX = Math.max(0, w - noteW);
  const maxY = Math.max(0, h - noteH);
  for (let i = 0; i < n; i++) {
    let best: Pos = { x: rand() * maxX, y: rand() * maxY };
    let bestD = -1;
    for (let k = 0; k < 40; k++) {
      const c = { x: rand() * maxX, y: rand() * maxY };
      let d = Infinity;
      for (const p of out) d = Math.min(d, Math.hypot((p.x - c.x) / noteW, (p.y - c.y) / noteH));
      if (d > bestD) {
        bestD = d;
        best = c;
      }
    }
    out.push(best);
  }
  return out;
}

const tiltOf = (i: number) => Math.sin(i * 12.9898) * 5; // degrees

type Props = { items: PortfolioItem[]; categories: Category[] };

export default function PortfolioBoard({ items, categories }: Props) {
  const params = useSearchParams();
  const initialCategory = categories.find((c) => c === params.get("category")) ?? null;
  const initialOpen = items.find((it) => it.slug === params.get("open")) ?? null;

  const boardRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0, noteW: 190 });
  const [pos, setPos] = useState<Pos[]>([]);
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
  const [active, setActive] = useState<Category | null>(initialCategory);
  const [open, setOpen] = useState<PortfolioItem | null>(initialOpen);
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);

  // lay the notes out over the board's real width
  const layout = useCallback(
    (seeded: boolean) => {
      const board = boardRef.current;
      if (!board) return;
      const w = board.clientWidth;
      const noteW = w < 640 ? 140 : 190;
      const noteH = noteW * 1.25;
      const perRow = Math.max(2, Math.floor(w / (noteW * 1.25)));
      const h = Math.max(560, Math.ceil(items.length / perRow) * noteH * 1.05 + noteH * 0.2);
      setSize({ w, h, noteW });
      setPos(spread(items.length, w, h, noteW, noteH, seeded ? rng(7) : Math.random));
    },
    [items.length],
  );

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    let lastW = 0;
    const ro = new ResizeObserver(() => {
      if (Math.abs(board.clientWidth - lastW) < 40) return;
      lastW = board.clientWidth;
      layout(true);
    });
    ro.observe(board);
    return () => ro.disconnect();
  }, [layout]);

  const bringToFront = (i: number) => setOrder((o) => [...o.filter((k) => k !== i), i]);

  const onPointerDown = (i: number) => (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { i, sx: e.clientX, sy: e.clientY, ox: pos[i].x, oy: pos[i].y, moved: false };
    bringToFront(i);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true;
    const el = e.currentTarget;
    const x = Math.min(size.w - el.offsetWidth, Math.max(0, d.ox + dx));
    const y = Math.min(size.h - el.offsetHeight, Math.max(0, d.oy + dy));
    setPos((p) => p.map((v, k) => (k === d.i ? { x, y } : v)));
  };

  const onPointerUp = (item: PortfolioItem) => () => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) setOpen(item);
  };

  const close = useCallback(() => setOpen(null), []);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const filterLink = (label: string, selected: boolean, onClick: () => void) => (
    <button key={label} onClick={onClick} className={selected ? "box italic" : "plain-link"}>
      {label}
    </button>
  );

  return (
    <>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[1.15rem]">
        {filterLink("All", active === null, () => setActive(null))}
        {categories.map((c) => filterLink(c, active === c, () => setActive(active === c ? null : c)))}
        <button onClick={() => layout(false)} className="plain-link ml-auto">
          Shuffle
        </button>
      </div>

      <div ref={boardRef} className="relative mt-8 w-full select-none" style={{ height: size.h || 560 }}>
        {pos.length === items.length &&
          items.map((item, i) => {
            const dim = active !== null && item.category !== active;
            return (
              <button
                key={item.slug}
                aria-label={`${item.title}, ${item.year}`}
                onPointerDown={onPointerDown(i)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp(item)}
                onKeyDown={(e) => e.key === "Enter" && setOpen(item)}
                className="group absolute flex cursor-grab touch-none flex-col p-2.5 text-left text-black shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-[opacity] duration-200 active:cursor-grabbing"
                style={{
                  width: size.noteW,
                  left: pos[i].x,
                  top: pos[i].y,
                  rotate: `${tiltOf(i)}deg`,
                  zIndex: order.indexOf(i) + 1,
                  background: colorOf(i),
                  opacity: dim ? 0.12 : 1,
                  pointerEvents: dim ? "none" : "auto",
                }}
              >
                <span className="block aspect-[4/3] w-full overflow-hidden bg-black/15">
                  {item.images?.[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.images[0]} alt="" draggable={false} className="h-full w-full object-cover" />
                  )}
                </span>
                <span className="mt-2 block text-[1.05rem] leading-[1.02] group-hover:italic">{item.title}</span>
                <span className="mt-1 block text-[0.8rem] leading-tight">
                  {item.category}, {item.year}
                </span>
              </button>
            );
          })}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          className="fixed inset-0 overflow-y-auto"
          // inline so the page is always opaque and above the notes
          style={{ zIndex: 1000, background: "#d4d4d4", color: "#000" }}
        >
          <button
            onClick={close}
            className="plain-link fixed right-5 top-5 text-[1.15rem] md:right-6 md:top-6"
            style={{ zIndex: 1001 }}
          >
            Close
          </button>
          <article className="px-5 pb-24 pt-20 md:px-11 md:pt-24">
            <div className="max-w-[46rem] text-[1.15rem] leading-[1.15]">
              <h2 className="lede">{open.title}</h2>
              <p>
                {open.category}, {open.year}
              </p>
              <p className="mt-6">{open.summary}</p>
            </div>
            {open.links && open.links.length > 0 && (
              <ul className="mt-8 flex flex-wrap items-end gap-6">
                {open.links.map((l) => (
                  <li key={l.href}>
                    <LinkCard href={l.href} label={l.label} />
                  </li>
                ))}
              </ul>
            )}
            {open.images && open.images.length > 0 && <Gallery images={open.images} title={open.title} />}
          </article>
        </div>
      )}
    </>
  );
}
