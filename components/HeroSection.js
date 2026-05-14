import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import { UNSPLASH } from "@/lib/constants";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <Image
          src={UNSPLASH.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.18),_transparent_55%)]" />
      </div>

      <Container className="relative py-24 sm:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <FadeIn>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                {t.hero.badge}
              </p>
              <h1 className="font-display text-balance text-4xl font-semibold leading-tight text-surface sm:text-5xl lg:text-6xl">
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-surface/80">{t.hero.subtitle}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-3 text-sm font-semibold text-primary shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  {t.hero.ctaServices}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-3 text-sm font-semibold text-surface transition hover:border-secondary hover:text-secondary"
                >
                  {t.hero.ctaContact}
                </Link>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={120} className="relative hidden lg:block">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-card">
              <Image
                src={UNSPLASH.about}
                alt=""
                fill
                sizes="(min-width: 1024px) 420px, 0px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                <p className="text-sm font-medium text-surface">IVO COIFFURE N°1</p>
                <p className="text-xs text-surface/75">{t.about.p2}</p>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-secondary/30 blur-2xl" />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
