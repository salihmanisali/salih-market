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
  iconImage?: string;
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
    platform: "Web / PWA (Mobil & Masaüstü)",
    pricing: "Ücretsiz",
    iconEmoji: "🌟",
    iconImage: "/apps/kelime-kutusu.png",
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
      "PWA",
    ],
    highlights: [
      { label: "Kelime Paketi", value: "56 Tema" },
      { label: "Oyun Modu", value: "Tek & 2 Kişilik" },
      { label: "Seslendirme", value: "Normal & Yavaş" },
      { label: "Erişim", value: "Ücretsiz PWA" },
    ],
  },
  {
    slug: "nurlu-kelimeler",
    name: "Nurlu Kelimeler",
    tagline: "Osmanlıca – Türkçe interaktif kelime öğrenme ve yarışma oyunu",
    description:
      "10 temalı pakette 300 kavram, Osmanlıca hat ve Latin yazımı, sesli telaffuz, bilgi kartları, 4 şıklı test ve QR kod ile 2 kişilik yarışma sunan ücretsiz Osmanlıca kelime oyunu.",
    longDescription:
      "Nurlu Kelimeler, çocuklar ve öğrenciler için Osmanlıca – Türkçe kelime dağarcığını eğlenerek geliştirmek üzere tasarlanmış ücretsiz bir web (PWA) uygulamasıdır. Risale-i Nur terminolojisine odaklanan 10 temalı pakette toplam 300 kelimeyi; Osmanlıca/Arapça hat yazımı, Latin okunuşu, Türkçe anlamı, sesli telaffuz (normal ve yavaş), bilgi kartları, 4 şıklı test modu ve QR kod üzerinden anında 2 kişilik yarışma özellikleriyle sunar.",
    url: "https://tahir.salihefe.info",
    category: "Eğitim",
    status: "live",
    platform: "Web / PWA (Mobil & Masaüstü)",
    pricing: "Ücretsiz",
    iconEmoji: "🌙",
    iconImage: "/apps/nurlu-kelimeler.png",
    accentFrom: "#0f766e",
    accentTo: "#115e59",
    badgeColor: "teal",
    featured: true,
    releasedAt: "2026",
    version: "1.0",
    features: [
      "10 temalı pakette toplam 300 Risale-i Nur kavramı (İman ve Tevhid, Kâinat ve Yaratılış, Esma ve Sıfatlar, İlim/Akıl/Delil ve daha fazlası)",
      "Çift yönlü çalışma desteği: Osmanlıca → Türkçe ve Türkçe → Osmanlıca",
      "Her kelime için Osmanlıca/Arapça hat yazımı, Latin okunuşu, Türkçe anlam ve emoji ipuçları",
      "Bilgi Kartları (Flashcards), 4 şıklı Test modu ve 10 kelimelik hızlı Karışık Tekrar",
      "Otomatik seslendirme, normal ve yavaş hızda telaffuz dinleme seçenekleri",
      "QR kod ile kurulum gerektirmeden anında 2 kişilik yarışma modu",
    ],
    tags: [
      "Osmanlıca",
      "Kelime Oyunu",
      "Eğitim",
      "Risale-i Nur",
      "Flashcards",
      "QR Yarışma",
      "PWA",
    ],
    highlights: [
      { label: "Kelime Havuzu", value: "10 Paket / 300 Kelime" },
      { label: "Oyun Modu", value: "Tek & 2 Kişilik" },
      { label: "Yazım", value: "Osmanlıca & Latin" },
      { label: "Erişim", value: "Ücretsiz PWA" },
    ],
  },
];

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS.find((app) => app.slug === slug);
}

export function getCategories(): AppCategory[] {
  return Array.from(new Set(APPS.map((app) => app.category)));
}
