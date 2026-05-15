import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import { SALON } from "@/lib/constants";

const waLink = `https://wa.me/${SALON.whatsappE164}`;

export default function ContactSection({
  embedded = true,
  showContactLink = true,
  isPrimaryPage = false,
}) {
  const { t } = useLanguage();
  const TitleTag = isPrimaryPage ? "h1" : "h2";

  return (
    <section id="contact" className="bg-surface py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
              {t.contact.kicker}
            </p>
            <TitleTag className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl lg:text-5xl">
              {t.contact.title}
            </TitleTag>
            <p className="mt-4 text-base text-accent">{t.contact.subtitle}</p>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/70">
                  {t.contact.phone}
                </dt>
                <dd className="mt-2">
                  <a
                    href={`tel:${SALON.phoneTel}`}
                    className="text-lg font-semibold text-primary transition hover:text-secondary"
                  >
                    {SALON.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/70">
                  {t.contact.hours}
                </dt>
                <dd className="mt-2 text-base font-medium text-accent">{SALON.hours}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/70">
                  {t.contact.address}
                </dt>
                <dd className="mt-2 text-base text-accent">
                  <a
                    href={SALON.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-secondary"
                  >
                    {SALON.addressLine}
                    <br />
                    {SALON.city}
                  </a>
                </dd>
              </div>
            </dl>

            <p className="mt-6 text-sm text-accent/90">{t.contact.note}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-primary shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                {t.contact.ctaWhatsapp}
              </a>
              <a
                href={`tel:${SALON.phoneTel}`}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-primary/15 bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                {t.contact.ctaCall}
              </a>
            </div>

            {showContactLink ? (
              <div className="mt-8 text-sm text-accent">
                <Link
                  href="/contact"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {t.nav.contact} →
                </Link>
              </div>
            ) : null}
          </FadeIn>

          {embedded ? (
            <FadeIn delay={100}>
              <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-card">
                <div className="border-b border-primary/5 px-5 py-4">
                  <p className="text-sm font-semibold text-primary">{t.contact.mapTitle}</p>
                  <p className="text-xs text-accent">{SALON.fullAddress}</p>
                </div>
                <div className="relative aspect-[4/3] w-full bg-accent/10">
                  <iframe
                    title="Google Maps"
                    src={SALON.mapEmbedUrl}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="border-t border-primary/5 px-5 py-3">
                  <a
                    href={SALON.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-secondary transition hover:text-primary"
                  >
                    {t.contact.openMaps} →
                  </a>
                </div>
              </div>
            </FadeIn>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
