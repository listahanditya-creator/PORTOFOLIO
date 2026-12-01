// Decides how a link opens on the page.
//  - "book":  PDFs (Google Drive files, local or remote .pdf) → shown as a book, read on the page
//  - "video": YouTube → embedded player
//  - "site":  websites that allow being shown inside another page
//  - null:    sites that refuse it (they send X-Frame-Options / frame-ancestors) → open in a new tab

export type Embed = { kind: "book" | "video" | "site"; src: string };

// Checked 2026-12-01: these send X-Frame-Options DENY/SAMEORIGIN, so they can't be shown on the page.
const BLOCKED_HOSTS = [
  "doi.org",
  "jurnal.ugm.ac.id",
  "medium.com",
  "smeru.or.id",
  "vanabbemuseum.nl",
  "insideindonesia.org",
  "instagram.com",
];

export function embedFor(href: string): Embed | null {
  const drive = href.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  if (drive) return { kind: "book", src: `https://drive.google.com/file/d/${drive[1]}/preview` };
  if (/\.pdf($|[?#])/i.test(href)) return { kind: "book", src: href };

  let url: URL;
  try {
    url = new URL(href, "http://localhost");
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, "");

  if (host === "youtube.com" && url.searchParams.get("v")) {
    return { kind: "video", src: `https://www.youtube-nocookie.com/embed/${url.searchParams.get("v")}` };
  }
  if (host === "youtu.be") return { kind: "video", src: `https://www.youtube-nocookie.com/embed${url.pathname}` };

  if (BLOCKED_HOSTS.some((b) => host === b || host.endsWith(`.${b}`))) return null;
  return { kind: "site", src: href };
}
