"use client";

import { useEffect } from "react";
import type { Embed } from "@/lib/embed";

/** Full-screen reader for a book, video or website, opened on top of the page. */
export default function Viewer({
  embed,
  href,
  label,
  onClose,
}: {
  embed: Embed;
  href: string;
  label: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation(); // close the reader, not the page under it
      onClose();
    };
    window.addEventListener("keydown", onKey, { capture: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey, { capture: true });
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-label={label}
      className="fixed inset-0 flex flex-col"
      style={{ zIndex: 1100, background: "#000", color: "#fff" }}
    >
      <div className="flex items-center justify-between gap-6 px-5 py-4 text-[1.15rem] md:px-6">
        <span className="truncate">{label}</span>
        <span className="flex shrink-0 gap-6">
          {embed.kind === "site" && (
            <a href={href} target="_blank" rel="noopener noreferrer" className="plain-link">
              New tab
            </a>
          )}
          <button onClick={onClose} aria-label="Close" title="Close" className="plain-link text-[1.6rem] leading-none">
            ✕
          </button>
        </span>
      </div>
      {embed.kind === "video" ? (
        <div className="flex flex-1 items-center justify-center p-4">
          <iframe
            src={embed.src}
            title={label}
            className="aspect-video w-full max-w-[80rem] border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      ) : (
        <iframe src={embed.src} title={label} className="w-full flex-1 border-0 bg-white" allow="autoplay; fullscreen" />
      )}
    </div>
  );
}
