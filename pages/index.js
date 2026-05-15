import Head from "next/head";
import { useLanguage } from "@/context/LanguageContext";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import { LOGO, SALON } from "@/lib/constants";
import { siteUrl } from "@/lib/site";

export default function Home() {
  const { t, lang } = useLanguage();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SALON.name,
    image: `${siteUrl}${LOGO.src}`,
    telephone: SALON.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: SALON.addressLine,
      addressLocality: "Bamako",
      addressCountry: "ML",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SALON.latitude,
      longitude: SALON.longitude,
    },
    hasMap: SALON.mapUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "22:00",
    },
    areaServed: "Bamako",
    url: siteUrl,
    priceRange: "$$",
  };

  return (
    <>
      <Head>
        <title>{t.meta.homeTitle}</title>
        <meta name="description" content={t.meta.homeDesc} />
        <meta name="keywords" content={t.meta.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={t.meta.homeTitle} />
        <meta property="og:description" content={t.meta.homeDesc} />
        <meta property="og:locale" content={lang === "fr" ? "fr_ML" : "en_ML"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.meta.homeTitle} />
        <meta name="twitter:description" content={t.meta.homeDesc} />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <WhyChooseUs />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
