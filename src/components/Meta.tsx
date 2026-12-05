"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Small pink contact block, pinned top-left. It follows the page when you
 * scroll, fading to low opacity so it doesn't sit on top of the content;
 * hovering (or scrolling back to the top) brings it back to full strength.
 */
export default function Meta() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`meta fixed left-5 top-5 z-40 transition-opacity duration-300 hover:opacity-100 focus-within:opacity-100 md:left-6 md:top-6 ${
        scrolled ? "opacity-20" : "opacity-100"
      }`}
    >
      <Link href="/" className="plain-link block">
        Eliesta Handitya
      </Link>
      <p className="mt-3">
        <a href="mailto:listahanditya@gmail.com" className="plain-link">
          listahanditya@gmail.com
        </a>
      </p>
      <nav className="mt-3 flex flex-col">
        <Link href="/cv" className="plain-link">Curriculum Vitae</Link>
        <Link href="/portfolio" className="plain-link">Portfolio</Link>
      </nav>
    </header>
  );
}
