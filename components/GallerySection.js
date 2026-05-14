import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function GallerySection() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="bg-primary py-20 text-surface sm:py-24">
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
            {t.gallery.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{t.gallery.title}</h2>
          <p className="mt-4 text-base text-surface/75">{t.gallery.subtitle}</p>
        </FadeIn>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {GALLERY_IMAGES.map((img, index) => (
            <FadeIn key={img.src} delay={index * 40} className="mb-5 break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-card">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={img.src}
                    alt={t.gallery[img.altKey]}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
                  <figcaption className="absolute bottom-4 left-4 right-4 translate-y-2 text-sm font-medium opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {t.gallery[img.altKey]}
                  </figcaption>
                </div>
              </figure>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
