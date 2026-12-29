import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Wrench,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PrintCvButton } from "@/components/PrintCvButton";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim & CV — Salih Efe",
  description:
    "Salih Efe — 10+ yıllık kurumsal deneyime sahip Senior Java Developer & Uygulama Geliştirici. Özgeçmiş (CV), kurumsal projeler, teknik yetkinlikler ve iletişim bilgileri.",
  alternates: {
    canonical: "/iletisim",
  },
  openGraph: {
    title: "Salih Efe — İletişim & CV | salihefe.info",
    description:
      "Senior Java Developer & Uygulama Geliştirici. Özgeçmiş, projeler ve iletişim kanalları.",
    url: `${siteConfig.url}/iletisim`,
    type: "profile",
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: "Salih Efe — İletişim & CV | salihefe.info",
    description:
      "Senior Java Developer & Uygulama Geliştirici. Özgeçmiş, kurumsal projeler ve iletişim kanalları.",
  },
};

export default function ContactCvPage() {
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
            name: "İletişim & CV",
            item: `${siteConfig.url}/iletisim`,
          },
        ],
      },
      {
        "@type": "ProfilePage",
        url: `${siteConfig.url}/iletisim`,
        inLanguage: "tr-TR",
        mainEntity: {
          "@type": "Person",
          name: PROFILE.fullName,
          alternateName: PROFILE.brandName,
          jobTitle: PROFILE.title,
          description: PROFILE.about,
          email: `mailto:${PROFILE.email}`,
          url: siteConfig.url,
          sameAs: [PROFILE.linkedin, PROFILE.github],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kocaeli",
            addressCountry: "TR",
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Kocaeli Üniversitesi",
          },
          knowsAbout: PROFILE.skills.flatMap((group) => group.items),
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

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Üst Profil / CV Kartı */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-2xl font-extrabold tracking-tight text-white shadow-md shadow-indigo-500/20"
                aria-hidden="true"
              >
                {PROFILE.initials}
              </div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{PROFILE.availability}</span>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {PROFILE.fullName}
                </h1>
                <p className="text-base font-medium text-slate-600 sm:text-lg">
                  {PROFILE.title}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {PROFILE.location}
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-indigo-600"
                  >
                    <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Aksiyon Butonları */}
            <div className="no-print flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition-colors hover:bg-indigo-700"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>E-posta Gönder</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>

              <PrintCvButton />
            </div>
          </div>

          {/* Özet Metrik Şeridi */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-4">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
              >
                <div className="text-xs font-medium text-slate-500">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ana CV İki Sütunlu Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Sol Ana Sütun (2/3) */}
          <div className="space-y-8 lg:col-span-2">
            {/* Hakkımda */}
            <section className="print-break-avoid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
              <h2 className="text-lg font-bold text-slate-900">Hakkımda</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {PROFILE.about}
              </p>
            </section>

            {/* Deneyim */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Profesyonel Deneyim
                </h2>
              </div>

              <div className="mt-6 space-y-6">
                {PROFILE.experience.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.role}`}
                    className="print-break-avoid relative border-l-2 border-indigo-100 pl-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-indigo-600 bg-white"
                    />
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="text-base font-bold text-slate-900">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-semibold text-indigo-600">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-600">
                      {exp.company} • {exp.location}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {exp.summary}
                    </p>
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Öne Çıkan Projeler */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Öne Çıkan Projeler
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4">
                {PROFILE.projects.map((project) => (
                  <article
                    key={project.name}
                    className="print-break-avoid rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition-colors hover:border-slate-200"
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                          {project.url ? (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 hover:text-indigo-600"
                            >
                              <span>{project.name}</span>
                              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                            </a>
                          ) : (
                            project.name
                          )}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          {project.organization}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-semibold text-slate-500">
                        {project.period}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200/80 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Eğitim */}
            <section className="print-break-avoid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Eğitim</h2>
              </div>

              <div className="mt-5 space-y-4">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.school}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {edu.school}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {edu.degree} • {edu.location}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sağ Yan Sütun (1/3) */}
          <aside className="space-y-6">
            {/* İletişim Kanalları */}
            <section className="print-break-avoid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900">
                İletişim Bilgileri
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Proje, danışmanlık veya geri bildirim için doğrudan ulaşabilirsiniz.
              </p>

              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="truncate font-medium">{PROFILE.email}</span>
                  </a>
                </li>

                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700"
                  >
                    <span className="truncate font-medium">
                      linkedin.com/in/salih-efe
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </a>
                </li>

                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700"
                  >
                    <span className="truncate font-medium">
                      github.com/salihmanisali
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </a>
                </li>

                <li>
                  <Link
                    href="/"
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700"
                  >
                    <Globe className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="truncate font-medium">salihefe.info</span>
                  </Link>
                </li>
              </ul>
            </section>

            {/* Teknik Yetkinlikler */}
            <section className="print-break-avoid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">
                  Teknik Yetkinlikler
                </h2>
              </div>

              <div className="mt-4 space-y-4">
                {PROFILE.skills.map((group) => (
                  <div key={group.category}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {group.category}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Hizmetler */}
            <section className="print-break-avoid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">
                  Hizmet Alanları
                </h2>
              </div>

              <div className="mt-4 space-y-3.5">
                {PROFILE.services.map((service) => (
                  <div key={service.title}>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Diller */}
            <section className="print-break-avoid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">Diller</h2>
              </div>

              <ul className="mt-3 space-y-2 text-sm">
                {PROFILE.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="font-medium text-slate-800">
                      {lang.name}
                    </span>
                    <span className="text-xs text-slate-500">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
