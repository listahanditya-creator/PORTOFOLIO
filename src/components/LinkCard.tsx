"use client";

import { useState } from "react";
import { embedFor } from "@/lib/embed";
import { linkThumb } from "@/lib/linkThumb";
import Viewer from "@/components/Viewer";

/**
 * Link shown as a picture, no typed address. PDFs look like a book; everything
 * that can be shown on the page opens in the reader, the rest opens a new tab.
 */
export default function LinkCard({ href, label }: { href: string; label: string }) {
  const thumb = linkThumb(href);
  const embed = embedFor(href);
  const [open, setOpen] = useState(false);
  const isBook = embed?.kind === "book";

  const picture = (
    <span
      className={`relative block w-full overflow-hidden bg-white transition-transform duration-200 group-hover:-translate-y-1 ${
        isBook ? "aspect-[3/4] shadow-[3px_4px_10px_rgba(0,0,0,0.25)]" : "aspect-[4/3]"
      }`}
    >
      {thumb ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <span className="font-title flex h-full w-full items-end p-4 text-[1.6rem] leading-[1.05] text-pink">{label}</span>
      )}
      {isBook && (
        <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/30 to-transparent" />
      )}
    </span>
  );
  const caption = <span className="mt-2 inline box text-[1.05rem] group-hover:italic">{label}</span>;
  const width = isBook ? "w-56 md:w-64" : "w-80 md:w-96";

  if (!embed) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`group block ${width}`}>
        {picture}
        {caption}
      </a>
    );
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className={`group block ${width} text-left`} aria-label={`Open ${label}`}>
        {picture}
        {caption}
      </button>
      {open && <Viewer embed={embed} href={href} label={label} onClose={() => setOpen(false)} />}
    </>
  );
}
