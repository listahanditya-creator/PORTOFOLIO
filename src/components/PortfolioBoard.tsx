"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, PortfolioItem } from "@/data/portfolio";
import Gallery from "@/components/Gallery";
import BookViewer from "@/components/BookViewer";
import LinkCard from "@/components/LinkCard";
import { linkThumb } from "@/lib/linkThumb";

/** Picture on a note: its own photo, otherwise the thumbnail of its first link. */
const coverOf = (item: PortfolioItem) =>
  item.images?.[0] ?? item.links?.map((l) => linkThumb(l.href)).find(Boolean);

// note colours from the palette
const NOTE_COLORS = ["#ff4433", "#f7962f", "#a0122f", "#5e4a33"];
const colorOf = (i: number) => NOTE_COLORS[i % NOTE_COLORS.length];

type Pos = { x: number; y: number; tilt: number }; // px, top-left of the note; tilt in degrees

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

/**
 * Loose grid: every note has its own cell (so nothing piles up), but sits a little
 * off-centre, with alternate columns staggered down, so it still reads as organic.
 */
function looseGrid(n: number, w: number, noteW: number, noteH: number, rand: () => number) {
  const cols = Math.max(2, Math.floor(w / (noteW * 1.22)));
  const cellW = w / cols;
  const rowH = noteH * 1.14;
  const slackX = Math.max(0, cellW - noteW);
  const pos: Pos[] = Array.from({ length: n }, (_, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = c * cellW + slackX / 2 + (rand() - 0.5) * (slackX + noteW * 0.55);
    const y = 12 + r * rowH + (c % 2) * rowH * 0.3 + (rand() - 0.5) * noteH * 0.55;
    // lean both ways: neighbours tend to lean opposite, each by its own amount (1.5°–7°)
    const sign = (c + r) % 2 === 0 ? 1 : -1;
    const tilt = (rand() < 0.8 ? sign : -sign) * (1.5 + rand() * 5.5);
    return { x: Math.min(Math.max(0, x), w - noteW), y: Math.max(0, y), tilt };
  });
  const rows = Math.ceil(n / cols);
  return { pos, h: rows * rowH + rowH * 0.45 };
}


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
  // the note a project was opened from, so the panel can grow out of it and shrink back into it
  const originEl = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  // lay the notes out over the board's real width
  const layout = useCallback(
    (seeded: boolean) => {
      const board = boardRef.current;
      if (!board) return;
      const w = board.clientWidth;
      const noteW = w < 640 ? 140 : 190;
      const noteH = noteW * 1.25;
      const { pos, h } = looseGrid(items.length, w, noteW, noteH, seeded ? rng(7) : Math.random);
      setSize({ w, h: Math.max(560, h), noteW });
      setPos(pos);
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
    setPos((p) => p.map((v, k) => (k === d.i ? { ...v, x, y } : v)));
  };

  const openFrom = (item: PortfolioItem, el: HTMLElement) => {
    originEl.current = el;
    setOpen(item);
  };

  const onPointerUp = (item: PortfolioItem) => (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) openFrom(item, e.currentTarget);
  };

  const reducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** transform that makes the panel sit exactly over the note it came from */
  const fromNote = () => {
    const panel = panelRef.current;
    const note = originEl.current;
    if (!panel || !note || !note.isConnected) return null;
    const t = panel.getBoundingClientRect();
    const o = note.getBoundingClientRect();
    return `translate(${o.left - t.left}px, ${o.top - t.top}px) scale(${o.width / t.width}, ${o.height / t.height})`;
  };

  // open: grow the panel out of the note
  useLayoutEffect(() => {
    if (!open || reducedMotion()) return;
    const panel = panelRef.current;
    overlayRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
    if (!panel) return;
    const start = fromNote();
    panel.animate(
      start
        ? [{ transform: start, opacity: 0.7 }, { transform: "none", opacity: 1 }]
        : [{ transform: "translateY(10px) scale(0.985)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 460, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
  }, [open]);

  // close: shrink the panel back into its note, then remove it
  const close = useCallback(() => {
    const panel = panelRef.current;
    if (closing.current) return;
    if (!panel || reducedMotion()) return setOpen(null);
    closing.current = true;
    const end = fromNote();
    overlayRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-in", fill: "forwards" });
    const anim = panel.animate(
      end
        ? [{ transform: "none", opacity: 1 }, { transform: end, opacity: 0.6 }]
        : [{ opacity: 1 }, { opacity: 0 }],
      { duration: 360, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" },
    );
    anim.onfinish = () => {
      closing.current = false;
      setOpen(null);
    };
  }, []);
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
                onKeyDown={(e) => e.key === "Enter" && openFrom(item, e.currentTarget)}
                className="group absolute flex cursor-grab touch-none flex-col p-2.5 text-left text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-[opacity] duration-200 active:cursor-grabbing"
                style={{
                  width: size.noteW,
                  left: pos[i].x,
                  top: pos[i].y,
                  rotate: `${pos[i].tilt}deg`,
                  zIndex: order.indexOf(i) + 1,
                  background: colorOf(i),
                  opacity: dim ? 0.12 : 1,
                  pointerEvents: dim ? "none" : "auto",
                }}
              >
                <span className="block aspect-[4/3] w-full overflow-hidden bg-black/15">
                  {coverOf(item) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={coverOf(item)} alt="" draggable={false} className="h-full w-full object-cover" />
                  ) : (
                    // no picture anywhere: a typographic cover so the note never looks empty
                    <span className="font-title flex h-full w-full items-end bg-white/85 p-2.5 text-[1.35rem] leading-[1.02] text-pink">
                      {item.title}
                    </span>
                  )}
                </span>
                <span className="font-title mt-2 block text-[1.15rem] leading-[1.02] group-hover:italic">{item.title}</span>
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
          style={{ zIndex: 1000 }}
          onClick={close}
        >
          {/* the board stays faintly visible behind the project; click outside to close */}
          <div
            ref={overlayRef}
            aria-hidden
            className="fixed inset-0"
            style={{ background: "rgba(255,255,255,0.62)", backdropFilter: "blur(2px)" }}
          />
          <article
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            className="relative mx-3 my-6 origin-top-left px-5 pb-16 pt-14 shadow-[0_10px_40px_rgba(36,19,38,0.25)] md:mx-auto md:my-14 md:w-[min(64rem,88vw)] md:px-11 md:pt-16"
            // tinted with the colour of the note it opened from, with a band of that colour on top
            style={{
              background: `color-mix(in srgb, ${colorOf(items.indexOf(open))} 14%, #e4e1e1)`,
              color: "#241326",
            }}
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-2.5"
              style={{ background: colorOf(items.indexOf(open)) }}
            />
            <button
              onClick={close}
              aria-label="Close" title="Close"
              className="plain-link absolute right-5 top-5 text-[1.6rem] leading-none md:right-6 md:top-6"
            >
              ✕
            </button>
            <div>
              <h2 className="lede">{open.title}</h2>
              <p className="mt-1">
                {open.category}, {open.year}
              </p>
              <div className="reading mt-6">
                <p>{open.summary}</p>
              </div>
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
            {open.images && open.images.length > 0 &&
              (open.book ? (
                <BookViewer pages={open.images} title={open.title} layout={open.book} />
              ) : (
                <Gallery images={open.images} title={open.title} />
              ))}
          </article>
        </div>
      )}
    </>
  );
}
