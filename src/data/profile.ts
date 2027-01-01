export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights?: string[];
}

export interface ProjectItem {
  name: string;
  period: string;
  organization: string;
  description: string;
  url?: string;
  tags: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  location: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

/**
 * CV ve İletişim sayfası verileri.
 * LinkedIn profilinizdeki herkese açık bilgilerle doldurulmuştur;
 * geçmiş pozisyon tarihleri ve ek detayları buradan dilediğiniz gibi güncelleyebilirsiniz.
 */
export const PROFILE = {
  fullName: "Salih Efe",
  brandName: "Salih Manisalı",
  initials: "SE",
  title: "Senior Java Developer & Uygulama Geliştirici",
  location: "Kocaeli, Türkiye",
  availability: "Danışmanlık & Proje İş Birliklerine Açık",
  email: "salihmanisali@gmail.com",
  website: "https://salihefe.info",
  linkedin: "https://www.linkedin.com/in/salih-efe/",
  github: "https://github.com/salihmanisali",
  about:
    "Deneyimli bir Java Developer olarak 10+ yıllık kurumsal yazılım geliştirme tecrübemle finans, e-ticaret, otomotiv/üretim ve kamu sektörlerinde yüksek erişilebilirlikli, ölçeklenebilir backend sistemleri ve modern web uygulamaları geliştiriyorum. Kurumsal mimari tasarımının yanı sıra kullanıcı odaklı, pratik ve kendi sunucularında barındırılan (self-hosted) web uygulamaları üretiyorum.",
  stats: [
    { label: "Kurumsal Deneyim", value: "10+ Yıl" },
    { label: "Odak Alanı", value: "Java & Web" },
    { label: "Sektörler", value: "Finans, E-Ticaret, Kamu" },
    { label: "Konum", value: "Kocaeli, TR" },
  ],
  services: [
    {
      title: "Kurumsal Backend Geliştirme",
      description:
        "Java ve Spring ekosistemi ile ölçeklenebilir, sürdürülebilir ve yüksek performanslı mikroservis ile monolitik sistem mimarileri.",
    },
    {
      title: "Web Uygulaması Geliştirme",
      description:
        "Uçtan uca modern web uygulamaları, kullanıcı dostu arayüzler ve SEO uyumlu dijital ürünlerin tasarlanıp yayına alınması.",
    },
    {
      title: "Self-Hosted & DevOps Kurulum",
      description:
        "Docker, Coolify ve bulut/yerel sunucu altyapıları üzerinde güvenli, düşük maliyetli ve kesintisiz uygulama dağıtım süreçleri.",
    },
  ],
  experience: [
    {
      company: "OBSS",
      role: "Senior Java Developer",
      location: "İstanbul, Türkiye",
      period: "Kurumsal Danışmanlık & Geliştirme",
      summary:
        "Büyük ölçekli kurumsal müşteriler için Java tabanlı backend servisleri, finans ve e-ticaret sistemleri geliştirme ve mimari iyileştirme çalışmaları.",
      highlights: [
        "Yüksek trafikli kurumsal sistemlerde Java / Spring Boot servis tasarımı",
        "Kod kalitesi, performans optimizasyonu ve sürdürülebilir mimari standartları",
      ],
    },
    {
      company: "Otomotiv, Kamu & Kurumsal Yazılım Projeleri",
      role: "Software Developer / Teknik Lider",
      location: "Kocaeli, İstanbul & Sakarya, Türkiye",
      period: "10+ Yıllık Kariyer Geçmişi",
      summary:
        "Üretim/lojistik, yerel yönetim bulut platformları ve iş süreçleri yönetimi alanlarında uçtan uca kurumsal yazılım geliştirme deneyimi.",
      highlights: [
        "Toyota Motor Company Turkey için dahili lojistik sistemi geliştirilmesi",
        "Kocaeli Büyükşehir Belediyesi bulut bilişim platformunun hayata geçirilmesi",
        "İş süreçleri yönetimi (BPM) ve performans ölçümleme sistemlerinin tasarımı",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      name: "Toyota Motor Company Turkey Internal Logistic System",
      period: "Oca 2020",
      organization: "Toyota Motor Manufacturing Turkey",
      description:
        "Otomotiv üretim ve fabrika içi lojistik süreçlerinin izlenmesi, planlanması ve optimizasyonu için geliştirilen kurumsal iç lojistik yazılımı.",
      tags: ["Java", "Enterprise", "Logistics", "Manufacturing"],
    },
    {
      name: "Kocaeli Metropolitan Municipality Cloud System",
      period: "Oca 2014",
      organization: "Kocaeli Büyükşehir Belediyesi",
      description:
        "Kocaeli Büyükşehir Belediyesindeki tüm yazılımları tek çatı altına toplayan kurumsal bulut bilişim uygulaması ve merkezi hizmet platformu.",
      url: "http://bulut.kocaeli.bel.tr/",
      tags: ["Cloud Platform", "Java", "Kamu", "Merkezi Mimari"],
    },
    {
      name: "İş Süreçleri Yönetimi ve Performans İzleme & Ölçümleme Sistemi",
      period: "Oca 2011 – Halen",
      organization: "Kurumsal BPM Platformu",
      description:
        "Kurumsal iş süreçlerinin modellenmesi, planlanması, görev takibi ve gerçek zamanlı performans ölçümleme yapısının oluşturulması.",
      tags: ["BPM", "Performans İzleme", "Kurumsal Yazılım"],
    },
    {
      name: "Kelime Kutusu (hulusi.salihefe.info)",
      period: "2026",
      organization: "salihefe.info App Market",
      description:
        "56 temalı kelime paketi, sesli telaffuz, test modu ve QR kod ile 2 kişilik yarışma desteği sunan interaktif İngilizce kelime öğrenme uygulaması.",
      url: "https://hulusi.salihefe.info",
      tags: ["PWA", "EdTech", "Self-Hosted"],
    },
    {
      name: "Nurlu Kelimeler (tahir.salihefe.info)",
      period: "2026",
      organization: "salihefe.info App Market",
      description:
        "10 temalı pakette 300 kavram, Osmanlıca hat ve Latin yazımı, sesli telaffuz, bilgi kartları, 4 şıklı test ve QR kod ile 2 kişilik yarışma sunan Osmanlıca – Türkçe kelime öğrenme uygulaması.",
      url: "https://tahir.salihefe.info",
      tags: ["PWA", "EdTech", "Osmanlıca", "Self-Hosted"],
    },
    {
      name: "ÖdevBot (odevbot.salihefe.info)",
      period: "2026",
      organization: "salihefe.info App Market",
      description:
        "Telegram sınıf gruplarındaki ödev ve duyuruları Gemini Flash AI ve n8n ile otomatik ayrıştıran, Java 25 / Spring Boot 4 / PostgreSQL tabanlı, KVKK uyumlu sınıf ödev takip ve raporlama asistanı.",
      url: "https://odevbot.salihefe.info",
      tags: ["Java 25", "Spring Boot", "Gemini AI", "n8n", "PostgreSQL"],
    },
  ] as ProjectItem[],
  education: [
    {
      school: "Kocaeli Üniversitesi",
      degree: "Lisans Eğitimi",
      period: "2002 – 2008",
      location: "Kocaeli, Türkiye",
    },
  ] as EducationItem[],
  skills: [
    {
      category: "Backend & Java Ekosistemi",
      items: [
        "Java",
        "Spring Boot",
        "Spring Framework",
        "REST API",
        "Mikroservis Mimarisi",
        "JPA / Hibernate",
        "SQL & İlişkisel Veritabanları",
      ],
    },
    {
      category: "Web & Frontend",
      items: [
        "TypeScript",
        "JavaScript",
        "Next.js",
        "React",
        "HTML5 & CSS3",
        "Tailwind CSS",
        "SEO & Web Performansı",
      ],
    },
    {
      category: "DevOps, Bulut & Araçlar",
      items: [
        "Docker",
        "Coolify (Self-Hosting)",
        "Git",
        "Linux",
        "CI/CD",
        "Bulut Bilişim",
      ],
    },
  ] as SkillGroup[],
  languages: [
    { name: "Türkçe", level: "Ana Dil" },
    { name: "İngilizce", level: "Profesyonel / Teknik Çalışma Yetkinliği" },
  ] as LanguageItem[],
} as const;
