import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
              {t.why.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl">
              {t.why.title}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-accent">
              {t.servicesPage.highlight}
            </p>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.why.points.map((point, index) => (
              <FadeIn key={point.title} delay={index * 70}>
                <div className="h-full rounded-2xl border border-primary/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-md">
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-base font-semibold text-primary">{point.title}</h3>
                  <p className="mt-2 text-sm text-accent">{point.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
