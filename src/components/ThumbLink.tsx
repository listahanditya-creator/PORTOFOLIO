"use client";

import { useCallback, useState } from "react";
import { embedFor } from "@/lib/embed";
import { linkThumb } from "@/lib/linkThumb";
import Viewer from "@/components/Viewer";

type Props = {
  href: string;
  label: string;
  thumbnail?: string;
  children: React.ReactNode;
};

/**
 * Black-box link used in the CV. Hovering shows a small picture of where it goes;
 * clicking opens it on the page when the site allows it, otherwise in a new tab.
 */
export default function ThumbLink({ href, label, thumbnail, children }: Props) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const embed = embedFor(href);
  const image = thumbnail ?? linkThumb(href);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="box"
        onClick={(e) => {
          if (!embed) return;
          e.preventDefault();
          setPos(null);
          setOpen(true);
        }}
        onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
        onMouseLeave={() => setPos(null)}
      >
        {children}
      </a>
      {pos && image && (
        <span
          aria-hidden
          className="pointer-events-none fixed z-50 hidden w-56 md:block"
          style={{ left: pos.x + 16, top: pos.y + 16 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="block h-36 w-full object-cover" />
        </span>
      )}
      {open && embed && <Viewer embed={embed} href={href} label={label} onClose={close} />}
    </>
  );
}
