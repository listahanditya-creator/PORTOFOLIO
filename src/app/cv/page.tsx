import type { Metadata } from "next";
import Meta from "@/components/Meta";
import ThumbLink from "@/components/ThumbLink";
import { cv, sectionId } from "@/data/cv";

export const metadata: Metadata = { title: "Curriculum Vitae — Eliesta Handitya" };

export default function CvPage() {
  return (
    <>
      <Meta />
      <main className="flex-1 px-5 pb-24 pt-44 md:px-11 md:pt-52">
        <h1 className="lede">Curriculum Vitae</h1>

        <div className="mt-10 flex max-w-[60rem] flex-col gap-12">
          {cv.map((section) => (
            <section key={section.heading} id={sectionId(section.heading)} className="scroll-mt-8">
              <h2 className="section mb-3">{section.heading}</h2>
              <ul className="flex flex-col gap-4 text-[1.15rem] leading-[1.15]">
                {section.entries.map((e, i) => (
                  <li key={i} className="grid gap-x-6 md:grid-cols-[11rem_1fr]">
                    <span className="meta self-baseline pt-[0.2em]">{e.period}</span>
                    <span>
                      {e.href ? (
                        <ThumbLink href={e.href} label={e.title} thumbnail={e.thumbnail}>
                          {e.title}
                        </ThumbLink>
                      ) : (
                        e.title
                      )}
                      {e.place && <span>, {e.place}</span>}
                      {e.note && <span className="mt-1 block text-[0.95rem] italic">{e.note}</span>}
                      {e.subs && (
                        <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[1rem] marker:text-pink">
                          {e.subs.map((sub) => (
                            <li key={sub.title}>
                              {sub.href ? (
                                <ThumbLink href={sub.href} label={sub.title}>
                                  {sub.title}
                                </ThumbLink>
                              ) : (
                                sub.title
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
