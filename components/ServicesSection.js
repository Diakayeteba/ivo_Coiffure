import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import { SERVICE_CARD_IMAGES } from "@/lib/constants";

const SERVICE_KEYS = [
  "menCut",
  "womenCut",
  "modernStyle",
  "beard",
  "manicure",
  "pedicure",
  "beauty",
];

function ServiceIcon({ name }) {
  const common = "h-6 w-6 text-secondary";
  switch (name) {
    case "menCut":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeWidth="1.6" d="M7 4h10M9 20h6M10 4v16M14 4v16" strokeLinecap="round" />
        </svg>
      );
    case "womenCut":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M8 5c2 3 2 7 0 10M16 5c-2 3-2 7 0 10M12 4v16"
          />
        </svg>
      );
    case "modernStyle":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeWidth="1.6" strokeLinecap="round" d="M5 12h14M9 7l-2 5 2 5M15 7l2 5-2 5" />
        </svg>
      );
    case "beard":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M8 10c0 4 1.5 7 4 7s4-3 4-7"
          />
          <path strokeWidth="1.6" strokeLinecap="round" d="M6 9h12" />
        </svg>
      );
    case "manicure":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M9 11V7a1 1 0 011-1h1a1 1 0 011 1v8"
          />
          <path strokeWidth="1.6" strokeLinecap="round" d="M7 20h10" />
        </svg>
      );
    case "pedicure":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeWidth="1.6" strokeLinecap="round" d="M8 14l2-6 2 6M14 14l2-6 2 6" />
          <path strokeWidth="1.6" strokeLinecap="round" d="M6 20h12" />
        </svg>
      );
    default:
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeWidth="1.6" strokeLinecap="round" d="M12 4v16M8 8h8M8 16h8" />
        </svg>
      );
  }
}

export default function ServicesSection({ showCta = true }) {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
            {t.services.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-4 text-base text-accent">{t.services.subtitle}</p>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {SERVICE_KEYS.map((key, index) => {
            const item = t.services.items[key];
            return (
              <FadeIn key={key} delay={index * 60}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary/5 bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-card">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image
                      src={SERVICE_CARD_IMAGES[key]}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent opacity-80 transition group-hover:opacity-90" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
                      <ServiceIcon name={key} />
                      <span>{item.title}</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm leading-relaxed text-accent">{item.desc}</p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        {showCta ? (
          <FadeIn className="mt-12 flex justify-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-primary/15 bg-primary px-8 py-3 text-sm font-semibold text-surface transition hover:bg-secondary hover:text-primary"
            >
              {t.services.cta}
            </Link>
          </FadeIn>
        ) : null}
      </Container>
    </section>
  );
}
