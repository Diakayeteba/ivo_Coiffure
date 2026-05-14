import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";

const navLinkClass =
  "relative text-sm font-medium text-surface/90 transition hover:text-secondary after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full";

export default function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/#gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-primary/95 shadow-soft backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.25rem]">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-secondary/70">
            <Image
              src="/logo/logo-mark.svg"
              alt={t.meta.homeTitle}
              width={40}
              height={40}
              priority
              className="object-cover"
            />
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg font-semibold tracking-tight text-surface">
              IVO COIFFURE
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
              N°1
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div
            className="flex items-center rounded-full border border-white/10 bg-white/5 p-1"
            role="group"
            aria-label={t.lang.label}
          >
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                lang === "fr"
                  ? "bg-secondary text-primary shadow"
                  : "text-surface/70 hover:text-surface"
              }`}
            >
              {t.lang.fr}
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                lang === "en"
                  ? "bg-secondary text-primary shadow"
                  : "text-surface/70 hover:text-surface"
              }`}
            >
              {t.lang.en}
            </button>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            {t.nav.book}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex rounded-full border border-white/10 bg-white/5 p-0.5">
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                lang === "fr" ? "bg-secondary text-primary" : "text-surface/70"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                lang === "en" ? "bg-secondary text-primary" : "text-surface/70"
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-surface"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      <div
        className={`md:hidden ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"} border-t border-white/10 bg-primary transition-opacity duration-200`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-3 text-base font-medium text-surface/90 hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 rounded-xl bg-secondary px-3 py-3 text-center text-base font-semibold text-primary"
            onClick={() => setOpen(false)}
          >
            {t.nav.book}
          </Link>
        </Container>
      </div>
    </header>
  );
}
