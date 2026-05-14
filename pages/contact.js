import Head from "next/head";
import { useLanguage } from "@/context/LanguageContext";
import ContactSection from "@/components/ContactSection";

export default function ContactPage() {
  const { t, lang } = useLanguage();

  return (
    <>
      <Head>
        <title>{t.meta.contactTitle}</title>
        <meta name="description" content={t.meta.contactDesc} />
        <meta name="keywords" content={t.meta.keywords} />
        <meta property="og:title" content={t.meta.contactTitle} />
        <meta property="og:description" content={t.meta.contactDesc} />
        <meta property="og:locale" content={lang === "fr" ? "fr_ML" : "en_ML"} />
      </Head>

      <ContactSection showContactLink={false} isPrimaryPage />
    </>
  );
}
