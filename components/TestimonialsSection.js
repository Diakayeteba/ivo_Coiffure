import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";

export default function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-primary/5 bg-white py-20 sm:py-24">
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
            {t.testimonials.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl">
            {t.testimonials.title}
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item, index) => (
            <FadeIn key={item.quote} delay={index * 80}>
              <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-primary/10 bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:border-secondary/40 hover:shadow-md">
                <p className="text-sm leading-relaxed text-accent">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-6 text-sm font-semibold text-primary">{item.author}</footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
