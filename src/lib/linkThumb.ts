import thumbs from "@/data/linkThumbs.json";

// Preview images for linked websites, fetched from each site's own share image
// (og:image) or the first page of a linked PDF. Regenerate by re-running the
// thumbnail script; add or override entries by hand in src/data/linkThumbs.json.
const map = thumbs as Record<string, string>;

export function linkThumb(href: string): string | undefined {
  return map[href];
}

export function linkHost(href: string): string {
  if (href.startsWith("/")) return "PDF";
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
