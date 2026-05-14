import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import { SALON, UNSPLASH } from "@/lib/constants";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-surface py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card ring-1 ring-primary/5">
              <Image
                src={UNSPLASH.about}
                alt={t.about.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/20" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden max-w-xs rounded-2xl border border-primary/10 bg-white p-5 shadow-soft sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                {SALON.name}
              </p>
              <p className="mt-2 text-sm text-accent">{SALON.fullAddress}</p>
            </div>
          </FadeIn>

          <div className="order-1 space-y-6 lg:order-2">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                {t.about.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl">
                {t.about.title}
              </h2>
              <p className="text-base leading-relaxed text-accent">{t.about.p1}</p>
              <p className="text-base leading-relaxed text-accent">{t.about.p2}</p>
            </FadeIn>

            <FadeIn delay={100}>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
                  <p className="text-2xl font-semibold text-primary">{t.about.stat1}</p>
                  <p className="text-xs text-accent">{t.about.stat1Sub}</p>
                </div>
                <div className="rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
                  <p className="text-2xl font-semibold text-primary">{t.about.stat2}</p>
                  <p className="text-xs text-accent">{t.about.stat2Sub}</p>
                </div>
                <div className="rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
                  <p className="text-2xl font-semibold text-primary">{t.about.stat3}</p>
                  <p className="text-xs text-accent">{t.about.stat3Sub}</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
