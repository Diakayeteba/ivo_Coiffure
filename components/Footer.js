import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import { SALON } from "@/lib/constants";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-primary/10 bg-primary text-surface">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-secondary/60">
                <Image src="/logo/logo-mark.svg" alt="" width={44} height={44} />
              </span>
              <div>
                <p className="font-display text-lg font-semibold">{SALON.name}</p>
                <p className="text-xs uppercase tracking-[0.22em] text-secondary">Bamako</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-surface/75">{t.footer.tagline}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-secondary">{t.footer.explore}</p>
            <ul className="mt-4 space-y-2 text-sm text-surface/80">
              <li>
                <Link href="/" className="transition hover:text-secondary">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-secondary">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="transition hover:text-secondary">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-secondary">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-secondary">{t.footer.hoursTitle}</p>
            <p className="mt-4 text-sm text-surface/80">{SALON.hours}</p>
            <p className="mt-3 text-sm text-surface/80">
              {SALON.addressLine}
              <br />
              {SALON.city}
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={SALON.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-surface transition hover:border-secondary hover:text-secondary"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5A4.5 4.5 0 1112 16a4.5 4.5 0 01-4.5-4.5zm0 2A2.5 2.5 0 1012 9a2.5 2.5 0 000 5zM17.5 6.5h.01a1 1 0 110 2h-.01a1 1 0 110-2z" />
                </svg>
              </a>
              <a
                href={SALON.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-surface transition hover:border-secondary hover:text-secondary"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M13.5 22v-9h3l.5-4h-3.5V7c0-1 .3-1.7 1.8-1.7H17V1.1C16.6 1 15.3 1 13.9 1 10.8 1 8.8 2.7 8.8 6.3V9H5v4h3.8v9h4.7z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-surface/60">
          {t.footer.rights}
        </div>
      </Container>
    </footer>
  );
}
