import Link from "next/link";

/** Small grey contact block, fixed top-left on every page. */
export default function Meta() {
  return (
    <header className="meta absolute left-5 top-5 z-40 md:left-6 md:top-6">
      <Link href="/" className="plain-link block">
        Eliesta Handitya
      </Link>
      <p>Researcher, Editor, Writer</p>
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
