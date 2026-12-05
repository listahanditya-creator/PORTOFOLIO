import Link from "next/link";
import { cv, profile, sectionId } from "@/data/cv";

// Layout follows the Figma landing frame: titles top-left, the bio indented
// under them, and a small italic list low on the right.
export default function Home() {
  const email = profile.contacts[0];
  return (
    <main className="flex min-h-screen flex-1 flex-col px-6 py-10 md:px-[10%] md:py-[4rem]">
      <nav className="font-title flex flex-col gap-2 text-pink text-[2.6rem] leading-[1.25] md:text-[3.2rem]">
        <Link href="/cv" className="plain-link w-fit">
          Curriculum Vitae
        </Link>
        <Link href="/portfolio" className="plain-link w-fit">
          Portfolio
        </Link>
      </nav>

      {/* bio in the global reading style; the CV list sits low on the right beside it */}
      <div className="mt-8 flex flex-col gap-10 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="reading md:ml-[11%]">
          <p>{profile.bio.join(" ")}</p>
          <p>
            <a href={email.href} className="underline underline-offset-2 hover:italic">
              {email.label}
            </a>
          </p>
        </div>

        <ul aria-label="CV sections" className="font-title subtitle shrink-0 text-[1.05rem] italic leading-[1.4] md:mr-[2%]">
          {cv.map((s) => (
            <li key={s.heading}>
              <Link href={`/cv#${sectionId(s.heading)}`} className="hover:underline">
                {s.heading}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
