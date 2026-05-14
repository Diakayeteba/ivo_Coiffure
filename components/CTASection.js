import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-primary via-primary to-accent py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.35),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.12),transparent_40%)]" />
      <Container className="relative">
        <FadeIn className="mx-auto max-w-3xl text-center text-surface">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{t.cta.title}</h2>
          <p className="mt-4 text-base text-surface/80">{t.cta.subtitle}</p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-secondary px-10 py-3 text-sm font-semibold text-primary shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl"
            >
              {t.cta.button}
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
