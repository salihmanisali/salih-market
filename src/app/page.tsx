import Link from "next/link";
import { ArrowUpRight, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { APPS, getCategories } from "@/data/apps";
import { MarketCatalog } from "@/components/MarketCatalog";
import { siteConfig } from "@/lib/site";

const FAQS = [
  {
    question: "salihefe.info üzerindeki uygulamalar ücretsiz mi?",
    answer:
      "Evet, Kelime Kutusu (İngilizce kelime oyunu) ve Nurlu Kelimeler (Osmanlıca kelime oyunu) dahil tüm eğitim uygulamaları tamamen ücretsiz ve reklamsızdır.",
  },
  {
    question: "Uygulamalar telefona veya bilgisayara kurulabilir mi?",
    answer:
      "Evet. Hem salihefe.info marketi hem de tüm uygulamalar PWA (Progressive Web App) uyumludur. Safari'de Paylaş → Ana Ekrana Ekle, Chrome/Edge'de ise Uygulamayı Yükle seçeneğiyle kurulum yapabilirsiniz.",
  },
  {
    question: "2 kişilik yarışma modu nasıl çalışır?",
    answer:
      "Kelime Kutusu ve Nurlu Kelimeler uygulamalarında herhangi bir kelime paketinde 2 Kişilik (QR) seçeneğini açarak ekrandaki QR kodu ikinci cihazdan okutabilir, kurulum veya üyelik gerektirmeden yarışabilirsiniz.",
  },
] as const;

export default function HomePage() {
  const categories = getCategories();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.brandTitle,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: "tr-TR",
        author: {
          "@type": "Person",
          name: siteConfig.author.name,
          url: `${siteConfig.url}/iletisim`,
        },
      },
      {
        "@type": "ItemList",
        name: "salihefe.info Uygulama Kataloğu",
        numberOfItems: APPS.length,
        itemListElement: APPS.map((app, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: app.name,
          url: `${siteConfig.url}/uygulamalar/${app.slug}`,
          item: {
            "@type": "SoftwareApplication",
            name: app.name,
            description: app.description,
            url: app.url,
            ...(app.iconImage ? { image: `${siteConfig.url}${app.iconImage}` } : {}),
            applicationCategory: "EducationalApplication",
            operatingSystem: "Web, iOS, Android",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "TRY",
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Bölümü */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-72 bg-[radial-gradient(ellipse_at_top,_rgba(79,70,229,0.12),_transparent_70%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>salihefe.info • Uygulama Marketi</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Öğrenme ve üretkenlik için{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                özenle geliştirilen
              </span>{" "}
              web uygulamaları.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Kurulum gerektirmeyen, hızlı ve reklamsız web uygulamalarını tek
              çatı altında keşfedin. Tüm uygulamalar{" "}
              <strong className="font-semibold text-slate-800">
                Salih Efe
              </strong>{" "}
              tarafından geliştirilmekte ve kendi sunucularında barındırılmaktadır.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#katalog"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Uygulamaları Keşfet</span>
              </a>

              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <span>Geliştirici &amp; CV</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Güven / Özellik Şeridi */}
          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-slate-100 pt-8 sm:grid-cols-3">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Zap className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">Anında Erişim</div>
                <div className="text-xs text-slate-500">
                  Tarayıcıdan kurulumsuz, hızlı kullanım
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">
                  Self-Hosted &amp; Temiz
                </div>
                <div className="text-xs text-slate-500">
                  Gizlilik odaklı, sade kullanıcı deneyimi
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">
                  Sürekli Genişleyen Katalog
                </div>
                <div className="text-xs text-slate-500">
                  Yeni araçlar ve eğitim uygulamaları yolda
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uygulama Kataloğu */}
      <div
        id="katalog"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <MarketCatalog apps={APPS} categories={categories} />

        {/* Sıkça Sorulan Sorular (SEO + Kullanıcı Rehberi) */}
        <section
          aria-labelledby="sss-heading"
          className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
        >
          <h2
            id="sss-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Sıkça Sorulan Sorular
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FAQS.map((faq) => (
              <div key={faq.question} className="space-y-1.5">
                <dt className="text-sm font-bold text-slate-900">
                  {faq.question}
                </dt>
                <dd className="text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Alt Çağrı Kartı */}
        <section
          aria-label="İletişim ve yeni uygulamalar"
          className="mt-14 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-sm sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                Yeni Uygulamalar &amp; İş Birliği
              </p>
              <h2 className="text-2xl font-bold tracking-tight">
                Özel bir uygulama fikriniz veya proje ihtiyacınız mı var?
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                10+ yıllık kurumsal yazılım geliştirme tecrübem, öne çıkan
                projelerim ve doğrudan iletişim bilgilerim için CV sayfama göz
                atabilirsiniz.
              </p>
            </div>

            <Link
              href="/iletisim"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-indigo-50"
            >
              <span>İletişim &amp; CV Sayfasına Git</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
