import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

// Archivo, normal width, for all text
const archivo = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Eliesta Handitya",
  description: "Eliesta Handitya — independent researcher, editor, and writer. CV and portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
