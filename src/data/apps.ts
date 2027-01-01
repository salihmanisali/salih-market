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

export interface AppArchitectureStep {
  title: string;
  description: string;
}

export interface AppTechLayer {
  layer: string;
  details: string;
}

export interface AppItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  url: string;
  githubUrl?: string;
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
  problem?: string;
  architectureIntro?: string;
  architectureSteps?: AppArchitectureStep[];
  techStack?: AppTechLayer[];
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
  {
    slug: "odevbot",
    name: "ÖdevBot",
    tagline:
      "Yapay zekâ destekli Telegram sınıf grubu ödev takip ve raporlama asistanı",
    description:
      "Telegram sınıf gruplarında öğretmenlerin yazdığı ödev, duyuru ve çalışma kağıtlarını Gemini AI ile otomatik ayrıştıran, gruptaki veli sorularını yanıtlayan ve Veli, Öğretmen, Admin için üç ayrı web rapor ekranı sunan akıllı sınıf asistanı.",
    longDescription:
      "ÖdevBot, okul sınıf gruplarındaki yoğun mesaj akışında ödevlerin, çalışma kağıtlarının ve sınav duyurularının kaybolmasını önlemek için geliştirilmiş açık kaynaklı, yapay zekâ destekli sınıf ödev asistanıdır. Öğretmenlere ve velilere hiçbir bot komutu ezberletmeden mevcut Telegram sınıf grubunda sessizce çalışır; Gemini Flash AI ile mesajları yapılandırıp Veli, Öğretmen ve Admin için üç ayrı web rapor ekranında sunar.",
    url: "https://odevbot.salihefe.info",
    githubUrl: "https://github.com/salihmanisali/odev_bot",
    category: "Eğitim",
    status: "live",
    platform: "Telegram Bot & Web (Mobil & Masaüstü)",
    pricing: "Ücretsiz",
    iconEmoji: "📚",
    accentFrom: "#2563eb",
    accentTo: "#4f46e5",
    badgeColor: "blue",
    featured: true,
    releasedAt: "2026",
    version: "1.0",
    features: [
      "Öğretmenlerin sınıf grubuna doğal dilde yazdığı ödevleri, çoklu fotoğraf albümlerini, PDF/DOCX belgelerini ve YouTube linklerini komut ezberletmeden sessizce yakalar.",
      'Velilerin grupta sorduğu "Yarına ne ödev var?" veya "Bu haftayı özetler misin?" gibi soruları yalnızca kayıtlı verilere dayanarak yanıtlar; normal grup sohbetine karışmaz.',
      'Şifresiz gizli bağlantıyla açılan Veli Raporu: duyurular, teslim tarihine göre sıralı ödev kartları, arama/ders filtresi, görsel büyütme (Lightbox) ve tarayıcı tabanlı "Tamamlandı" takibi.',
      "Öğretmen ve Admin Raporları: ders bazlı ödev dağılım grafiği, grupta sorulup botun cevaplayamadığı soruların tespiti, tek tıkla kayıt düzenleme ve çoklu sınıf botu yönetimi.",
    ],
    tags: [
      "YapayZeka",
      "TelegramBot",
      "Eğitim",
      "GeminiAI",
      "n8n",
      "Java25",
      "SpringBoot",
      "PostgreSQL",
    ],
    highlights: [
      { label: "Yapay Zekâ", value: "Gemini Flash AI" },
      { label: "Rapor Ekranı", value: "Veli · Öğretmen · Admin" },
      { label: "Grup Kullanımı", value: "Sıfır Komut / Doğal Dil" },
      { label: "Veri & Gizlilik", value: "KVKK · 30 Gün Oto-Silme" },
    ],
    problem:
      "Okul sınıf gruplarında yüzlerce mesaj arasında ödevlerin, çalışma kağıtlarının ve sınav duyurularının kaybolması; velilerin sürekli aynı soruları sorması ve öğretmenlerin ekstra panel veya bot komutu kullanmak istememesi.",
    architectureIntro:
      "Kimseye yeni bir uygulama veya bot komutu öğretmeden, her sınıfın mevcut Telegram grubuna kendi özel botu eklenir:",
    architectureSteps: [
      {
        title: "Akıllı Yakalama (n8n + Google Gemini AI)",
        description:
          "Grup yöneticilerinin (öğretmenlerin) yazdığı mesajlar analiz edilir; günlük selamlaşmalar elenir, ödev ve duyurular ders adı, başlık, açıklama ve teslim tarihiyle yapılandırılmış JSON olarak çıkarılır ve mesaja sessizce ✍ tepkisi bırakılır.",
      },
      {
        title: "Halüsinasyonsuz Soru-Cevap",
        description:
          "Veli grupta soru sorduğunda sistem PostgreSQL'deki aktif sınıf bağlamını çekerek yanıt üretir veya özet çıkarır; kayıtlarda olmayan hiçbir bilgiyi uydurmaz.",
      },
      {
        title: "Disksiz Güvenli Medya Vekili (Zero-Disk Media Proxy)",
        description:
          "Gönderilen fotoğraf ve PDF'ler sunucu diskinde depolanmaz; yalnızca sınıfın gizli erişim anahtarına sahip Veli/Öğretmen rapor ekranlarında Telegram üzerinden anlık vekillenerek (stream) gösterilir.",
      },
      {
        title: "KVKK & Güvenlik",
        description:
          "Sınıf raporlarına tahmin edilemez gizli token bağlantılarıyla şifresiz ve zahmetsizce erişilir; 30 günü aşan tüm ödev ve soru kayıtları her gece 03:00'te çalışan zamanlayıcıyla kalıcı olarak temizlenir.",
      },
    ],
    techStack: [
      {
        layer: "Backend & Web",
        details:
          "Java 25, Spring Boot 4.1.2 (Spring MVC, Spring Data JPA, Spring Security, Thymeleaf, Actuator)",
      },
      {
        layer: "Veritabanı",
        details:
          "PostgreSQL 17 (Flyway şema göçü, çoklu dosya ekleri için JSONB, Türkçe tam metin arama için GIN indeksleri)",
      },
      {
        layer: "Otomasyon & AI Katmanı",
        details:
          "n8n Workflow Engine + Google Gemini Flash (responseSchema tabanlı yapılandırılmış çıktı ve otomatik retry)",
      },
      {
        layer: "Frontend",
        details:
          "Mobil öncelikli SSR (Thymeleaf) + Tailwind CSS + Vanilla JS (localStorage ödev tamamlama, Lightbox, gömülü YouTube oynatıcı)",
      },
      {
        layer: "Altyapı & Dağıtım",
        details: "Docker, Coolify (Self-Hosted PaaS) ve Cloudflare Zero Trust Tunnel",
      },
    ],
  },
];

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS.find((app) => app.slug === slug);
}

export function getCategories(): AppCategory[] {
  return Array.from(new Set(APPS.map((app) => app.category)));
}
