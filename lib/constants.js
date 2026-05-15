export const SALON = {
  name: "IVO COIFFURE N°1",
  shortName: "IVO COIFFURE",
  addressLine: "Samaya – Route de Kangaba",
  city: "Bamako – Mali",
  fullAddress: "Samaya – Route de Kangaba – Bamako – Mali",
  hours: "09:00 – 22:00",
  phoneDisplay: "93 29 63 02",
  phoneTel: "+22393296302",
  whatsappE164: "22393296302",
  latitude: 12.550995,
  longitude: -8.057867,
  mapUrl:
    "https://www.google.com/maps/place/12%C2%B033'03.6%22N+8%C2%B003'28.3%22W/@12.5506938,-8.0605556,16.75z/data=!4m4!3m3!8m2!3d12.550995!4d-8.057867",
  mapEmbedUrl: "https://www.google.com/maps?q=12.550995,-8.057867&output=embed",
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
};

export const LOGO = {
  src: "/logo/logo.png",
  width: 200,
  height: 72,
};

const u = (id, w) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

export const UNSPLASH = {
  hero: u("1585747860715-2ba37e788b70", 2000),
  about: u("1560066984-138dadb4c035", 1200),
};

/** Cartes services — URLs actives (vérifiées côté CDN Unsplash) */
export const SERVICE_CARD_IMAGES = {
  menCut: u("1621605815971-fbc98d665033", 1200),
  womenCut: u("1522337360788-8b13dee7a37e", 1200),
  modernStyle: u("1633681926022-84c23e8cb2d6", 1200),
  beard: u("1599351431202-1e0f0137899a", 1200),
  manicure: u("1516975080664-ed2fc6a32937", 1200),
  pedicure: u("1507003211169-0a1dd7228f2d", 1200),
  beauty: u("1570172619644-dfd03ed5d881", 1200),
};

export const GALLERY_IMAGES = [
  {
    src: u("1580618672591-eb180b1a973f", 1200),
    altKey: "gallery1Alt",
  },
  {
    src: u("1616394584738-fc6e612e71b9", 1200),
    altKey: "gallery2Alt",
  },
  {
    src: u("1522337360788-8b13dee7a37e", 1200),
    altKey: "gallery3Alt",
  },
  {
    src: u("1599351431202-1e0f0137899a", 1200),
    altKey: "gallery4Alt",
  },
  {
    src: u("1516975080664-ed2fc6a32937", 1200),
    altKey: "gallery5Alt",
  },
  {
    src: u("1521590832167-7bcbfaa6381f", 1200),
    altKey: "gallery6Alt",
  },
  {
    src: u("1633681926022-84c23e8cb2d6", 1200),
    altKey: "gallery7Alt",
  },
  {
    src: u("1519494026892-80bbd2d6fd0d", 1200),
    altKey: "gallery8Alt",
  },
];
