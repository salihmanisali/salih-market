export type AppStatus = "live" | "beta" | "coming-soon";

export type AppCategory =
  | "Eğitim"
  | "Üretkenlik"
  | "Araçlar"
  | "Oyun"
  | "Kurumsal";

export interface AppHighlight {
  label: string;
  value: string;
}

export interface AppItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  url: string;
  category: AppCategory;
  status: AppStatus;
  platform: string;
  pricing: "Ücretsiz" | "Freemium" | "Açık Kaynak";
  iconEmoji: string;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
  featured?: boolean;
  releasedAt: string;
  version?: string;
  features: string[];
  tags: string[];
  highlights: AppHighlight[];
}

/**
 * Yeni bir uygulama eklemek için bu diziye yeni bir AppItem nesnesi eklemeniz yeterlidir.
 * Ana sayfa, kategori filtreleri, detay sayfası (/uygulamalar/[slug]) ve sitemap.xml
 * otomatik olarak güncellenir.
 */
export const APPS: AppItem[] = [
  {
    slug: "kelime-kutusu",
    name: "Kelime Kutusu",
    tagline: "İnteraktif İngilizce kelime öğrenme ve 2 kişilik yarışma oyunu",
    description:
      "56 temalı kelime paketi, sesli telaffuz, bilgi kartları, 4 şıklı test modu ve QR kod ile 2 kişilik yarışma sunan web tabanlı İngilizce kelime oyunu.",
    longDescription:
      "Kelime Kutusu, her yaştan öğrencinin İngilizce kelime dağarcığını eğlenerek geliştirmesi için tasarlanmış ücretsiz bir web uygulamasıdır. Çift yönlü çalışma (İngilizce → Türkçe ve Türkçe → İngilizce), normal ve yavaş hızda sesli telaffuz, akıllı bilgi kartları, 4 şıklı test modu ve QR kod üzerinden arkadaşlarla anında 2 kişilik yarışma özelliklerini tek bir sade arayüzde birleştirir.",
    url: "https://hulusi.salihefe.info",
    category: "Eğitim",
    status: "live",
    platform: "Web (Mobil & Masaüstü)",
    pricing: "Ücretsiz",
    iconEmoji: "🌟",
    accentFrom: "#4f46e5",
    accentTo: "#7c3aed",
    badgeColor: "indigo",
    featured: true,
    releasedAt: "2026",
    version: "1.0",
    features: [
      "56 farklı temada (Hayvanlar, Meslekler, Günlük Fiiller, Uzay, Okul ve daha fazlası) hazır kelime paketi",
      "Çift yönlü çalışma desteği: İngilizce → Türkçe ve Türkçe → İngilizce",
      "Bilgi Kartları (Flashcards) ve 4 şıklı Test modu ile pekiştirme",
      "Otomatik seslendirme, normal ve yavaş telaffuz dinleme seçenekleri",
      "QR kod ile kurulum gerektirmeden anında 2 kişilik yarışma modu",
      "10 kelimelik hızlı Karışık Tekrar modu ile günlük pratik",
    ],
    tags: [
      "İngilizce",
      "Kelime Oyunu",
      "Eğitim",
      "Flashcards",
      "QR Yarışma",
      "Sesli Telaffuz",
    ],
    highlights: [
      { label: "Kelime Paketi", value: "56 Tema" },
      { label: "Oyun Modu", value: "Tek & 2 Kişilik" },
      { label: "Seslendirme", value: "Normal & Yavaş" },
      { label: "Erişim", value: "Ücretsiz Web" },
    ],
  },
];

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS.find((app) => app.slug === slug);
}

export function getCategories(): AppCategory[] {
  return Array.from(new Set(APPS.map((app) => app.category)));
}
