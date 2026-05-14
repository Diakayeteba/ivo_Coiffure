import { useLanguage } from "@/context/LanguageContext";
import { SALON } from "@/lib/constants";

const waLink = `https://wa.me/${SALON.whatsappE164}`;

export default function WhatsAppFloat() {
  const { t } = useLanguage();

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      aria-label={t.contact.ctaWhatsapp}
    >
      <svg className="h-7 w-7" viewBox="0 0 32 32" aria-hidden>
        <path
          fill="currentColor"
          d="M16.04 3C9.45 3 4.04 8.42 4.04 15c0 2.21.64 4.28 1.75 6.04L4 29l8.17-1.75A11.9 11.9 0 0016.04 27h.01C22.63 27 28 21.58 28 15S22.63 3 16.04 3zm6.77 16.86c-.29.82-1.45 1.5-2 1.55-.51.05-1.16.07-1.87-.17-.43-.14-1-.5-1.73-.97-3.04 1.6-4.7 1.6-6.58-.96-.96-1.35-1.52-3.02-1.52-4.7 0-1.7.87-3.2 1.18-3.64.31-.43.66-.55.88-.55.22 0 .44.01.63.01.2 0 .47-.08.74.56.29.7.98 2.42 1.06 2.6.09.17.15.37.03.6-.12.22-.18.36-.35.55-.17.2-.36.44-.51.59-.17.17-.35.36-.15.7.2.35.9 1.48 1.93 2.4 1.33 1.19 2.45 1.56 2.8 1.73.35.17.55.14.75-.08.2-.22.86-1 1.09-1.34.23-.35.46-.29.77-.17.31.12 1.96.93 2.3 1.1.34.17.57.26.65.4.08.14.08.82-.21 1.64z"
        />
      </svg>
    </a>
  );
}
