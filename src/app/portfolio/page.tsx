import type { Metadata } from "next";
import { Suspense } from "react";
import Meta from "@/components/Meta";
import PortfolioBoard from "@/components/PortfolioBoard";
import { CATEGORIES, portfolio } from "@/data/portfolio";

export const metadata: Metadata = { title: "Portfolio — Eliesta Handitya" };

export default function PortfolioPage() {
  return (
    <>
      <Meta />
      <main className="relative flex flex-1 flex-col px-5 pb-24 pt-44 md:px-11 md:pt-52">
        <h1 className="lede">Portfolio</h1>
        <Suspense fallback={<div className="mt-8 min-h-[560px]" />}>
          <PortfolioBoard items={portfolio} categories={[...CATEGORIES]} />
        </Suspense>
      </main>
    </>
  );
}
