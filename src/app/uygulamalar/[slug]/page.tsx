import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  Lightbulb,
  Tag,
} from "lucide-react";
import { APPS, getAppBySlug } from "@/data/apps";
import { siteConfig } from "@/lib/site";

interface AppDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: AppDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) {
    return { title: "Uygulama Bulunamadı" };
  }

  return {
    title: `${app.name} — ${app.tagline}`,
    description: app.description,
    keywords: [...app.tags, app.name, app.category, "salihefe.info"],
    alternates: {
      canonical: `/uygulamalar/${app.slug}`,
    },
    openGraph: {
      title: `${app.name} | ${siteConfig.name}`,
      description: app.description,
      url: `${siteConfig.url}/uygulamalar/${app.slug}`,
      type: "website",
      locale: siteConfig.locale,
      ...(app.iconImage
        ? {
            images: [
              {
                url: app.iconImage,
                width: 512,
                height: 512,
                alt: `${app.name} uygulama ikonu`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary",
      title: `${app.name} — ${app.tagline}`,
      description: app.description,
      ...(app.iconImage ? { images: [app.iconImage] } : {}),
    },
  };
}

export default async function AppDetailPage({ params }: AppDetailPageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Uygulamalar",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: app.name,
            item: `${siteConfig.url}/uygulamalar/${app.slug}`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: app.name,
        description: app.longDescription,
        url: app.url,
        ...(app.iconImage ? { image: `${siteConfig.url}${app.iconImage}` } : {}),
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web, iOS, Android",
        inLanguage: "tr-TR",
        softwareVersion: app.version ?? "1.0",
        author: {
          "@type": "Person",
          name: siteConfig.author.name,
          url: `${siteConfig.url}/iletisim`,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "TRY",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Geri Dön */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Tüm Uygulamalar</span>
          </Link>
        </nav>

        {/* Ana Kart */}
        <article className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
          {/* Üst Başlık */}
          <div className="border-b border-slate-100 p-6 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                {app.iconImage ? (
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-900/10">
                    <Image
                      src={app.iconImage}
                      alt={`${app.name} uygulama ikonu`}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-4xl shadow-md shadow-indigo-500/20"
                    style={{
                      background: `linear-gradient(135deg, ${app.accentFrom}, ${app.accentTo})`,
                    }}
                    aria-hidden="true"
                  >
                    {app.iconEmoji}
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Yayında
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                      {app.category}
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      {app.pricing}
                    </span>
                  </div>

                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                    {app.name}
                  </h1>
                  <p className="text-base text-slate-600">{app.tagline}</p>
                </div>
              </div>

              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-700 hover:shadow-md"
              >
                <span>Uygulamayı Başlat</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Meta Satırı */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline"
                >
                  {app.url}
                </a>
              </span>
              {app.githubUrl && (
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    GitHub (Açık Kaynak)
                  </a>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-slate-400" aria-hidden="true" />
                {app.platform}
              </span>
              <span>Yayın Yılı: {app.releasedAt}</span>
              {app.version && <span>Sürüm: v{app.version}</span>}
            </div>
          </div>

          {/* Öne Çıkan Metrikler */}
          <div className="grid grid-cols-2 gap-px bg-slate-100 sm:grid-cols-4">
            {app.highlights.map((item) => (
              <div key={item.label} className="bg-slate-50/70 p-5">
                <div className="text-xs font-medium text-slate-500">
                  {item.label}
                </div>
                <div className="mt-1 text-base font-bold text-slate-900">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Açıklama ve Özellikler */}
          <div className="space-y-8 p-6 sm:p-10">
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-slate-900">
                Uygulama Hakkında
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {app.longDescription}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Öne Çıkan Özellikler
              </h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {app.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {app.problem && (
              <section className="space-y-3 border-t border-slate-100 pt-6">
                <div className="flex items-center gap-2">
                  <Lightbulb
                    className="h-4 w-4 text-amber-500"
                    aria-hidden="true"
                  />
                  <h2 className="text-lg font-bold text-slate-900">
                    Çözdüğü Problem
                  </h2>
                </div>
                <p className="rounded-2xl border border-amber-100 bg-amber-50/50 p-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {app.problem}
                </p>
              </section>
            )}

            {app.architectureSteps && app.architectureSteps.length > 0 && (
              <section className="space-y-4 border-t border-slate-100 pt-6">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Cpu
                      className="h-4 w-4 text-indigo-600"
                      aria-hidden="true"
                    />
                    <h2 className="text-lg font-bold text-slate-900">
                      Çözüm Yaklaşımı &amp; Mimari
                    </h2>
                  </div>
                  {app.architectureIntro && (
                    <p className="text-sm leading-relaxed text-slate-600">
                      {app.architectureIntro}
                    </p>
                  )}
                </div>

                <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {app.architectureSteps.map((step, index) => (
                    <li
                      key={step.title}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-1.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                          {index + 1}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {app.techStack && app.techStack.length > 0 && (
              <section className="space-y-4 border-t border-slate-100 pt-6">
                <div className="flex items-center gap-2">
                  <Code2
                    className="h-4 w-4 text-indigo-600"
                    aria-hidden="true"
                  />
                  <h2 className="text-lg font-bold text-slate-900">
                    Teknoloji Yığını (Tech Stack)
                  </h2>
                </div>
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {app.techStack.map((item) => (
                    <div
                      key={item.layer}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <dt className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                        {item.layer}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                        {item.details}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section className="space-y-3 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Etiketler</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {app.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </article>
      </div>
    </>
  );
}
