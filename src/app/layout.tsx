import type { Metadata } from "next";
import { Archivo, DM_Serif_Display } from "next/font/google";
import "./globals.css";

// Archivo, normal width, for body text
const archivo = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
});

// Titles are set in Moret (see globals.css). Until Moret is available,
// DM Serif Display stands in for it.
const titleFallback = DM_Serif_Display({
  variable: "--font-title-fallback",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Optional: an Adobe Fonts web project that contains Moret. Put its kit ID
// (the xxxxxxx in https://use.typekit.net/xxxxxxx.css) in .env.local as
// NEXT_PUBLIC_ADOBE_FONTS_KIT=xxxxxxx and restart the dev server.
const adobeKit = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT;

export const metadata: Metadata = {
  title: "Eliesta Handitya",
  description: "Eliesta Handitya — independent researcher, editor, and writer. CV and portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${titleFallback.variable} h-full antialiased`}>
      <head>{adobeKit && <link rel="stylesheet" href={`https://use.typekit.net/${adobeKit}.css`} />}</head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
