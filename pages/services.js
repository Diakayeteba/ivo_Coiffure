import Head from "next/head";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTASection from "@/components/CTASection";

export default function ServicesPage() {
  const { t, lang } = useLanguage();

  return (
    <>
      <Head>
        <title>{t.meta.servicesTitle}</title>
        <meta name="description" content={t.meta.servicesDesc} />
        <meta name="keywords" content={t.meta.keywords} />
        <meta property="og:title" content={t.meta.servicesTitle} />
        <meta property="og:description" content={t.meta.servicesDesc} />
        <meta property="og:locale" content={lang === "fr" ? "fr_ML" : "en_ML"} />
      </Head>

      <section className="bg-primary py-16 text-surface sm:py-20">
        <Container>
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
              {t.servicesPage.kicker}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              {t.servicesPage.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-surface/80">{t.servicesPage.intro}</p>
          </FadeIn>
        </Container>
      </section>

      <ServicesSection showCta={false} />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
