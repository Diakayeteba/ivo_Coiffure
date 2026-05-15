import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import { LOGO, SALON } from "@/lib/constants";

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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative sticky top-0 z-50 border-b border-secondary/25 bg-[#3d3452] shadow-lg supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
      <Container className="relative flex h-14 shrink-0 items-center justify-between gap-3 sm:h-16 lg:h-[4.25rem]">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg bg-[#f5f0e8] px-2 py-1 shadow-sm ring-1 ring-black/5"
          onClick={() => setOpen(false)}
        >
          <Image
            src={LOGO.src}
            alt={SALON.shortName}
            width={LOGO.width}
            height={LOGO.height}
            priority
            className="h-8 w-auto max-w-[7.5rem] object-contain sm:h-9 sm:max-w-[8.5rem] lg:h-10 lg:max-w-[9.5rem]"
          />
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
            className="flex items-center rounded-full border border-white/15 bg-white/10 p-1"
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

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <div className="flex rounded-full border border-white/15 bg-white/10 p-0.5">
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-surface"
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

      {open ? (
        <button
          type="button"
          className="fixed inset-0 top-14 z-40 bg-primary/50 backdrop-blur-[2px] md:hidden"
          aria-label="Fermer le menu"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div
        className={`md:hidden ${
          open
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible max-h-0 opacity-0"
        } absolute left-0 right-0 top-full z-50 overflow-hidden border-t border-white/10 bg-[#3d3452] shadow-xl transition-[opacity,max-height] duration-200`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-3 text-base font-medium text-surface/90 hover:bg-white/10"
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
