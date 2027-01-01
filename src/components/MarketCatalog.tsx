"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Code2,
  Sparkles,
  Globe,
  X,
} from "lucide-react";
import type { AppCategory, AppItem } from "@/data/apps";

interface MarketCatalogProps {
  apps: AppItem[];
  categories: AppCategory[];
}

const STATUS_LABELS: Record<AppItem["status"], { text: string; dot: string; bg: string }> = {
  live: {
    text: "Yayında",
    dot: "bg-emerald-500",
    bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  },
  beta: {
    text: "Beta",
    dot: "bg-amber-500",
    bg: "bg-amber-50 text-amber-700 border-amber-200/80",
  },
  "coming-soon": {
    text: "Yakında",
    dot: "bg-slate-400",
    bg: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

export function MarketCatalog({ apps, categories }: MarketCatalogProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<AppCategory | "Tümü">("Tümü");

  const filteredApps = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return apps.filter((app) => {
      const matchesCategory =
        selectedCategory === "Tümü" || app.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        app.name,
        app.tagline,
        app.description,
        app.category,
        ...app.tags,
      ]
        .join(" ")
        .toLocaleLowerCase("tr-TR");
      return haystack.includes(q);
    });
  }, [apps, query, selectedCategory]);

  return (
    <section aria-label="Uygulama kataloğu" className="space-y-8">
      {/* Arama ve Kategori Filtre Çubuğu */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Uygulama, etiket veya özellik ara..."
            aria-label="Uygulama ara"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Aramayı temizle"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Kategoriler">
          {(["Tümü", ...categories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-indigo-600 text-white shadow-xs shadow-indigo-500/20"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sonuç Sayacı */}
      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
        <span>
          Toplam <strong className="text-slate-900">{filteredApps.length}</strong>{" "}
          uygulama listeleniyor
        </span>
        {selectedCategory !== "Tümü" && (
          <button
            type="button"
            onClick={() => setSelectedCategory("Tümü")}
            className="text-indigo-600 hover:text-indigo-700"
          >
            Filtreyi sıfırla
          </button>
        )}
      </div>

      {/* Uygulama Kartları */}
      {filteredApps.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-800">
            Aramanızla eşleşen uygulama bulunamadı.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Farklı bir anahtar kelime deneyin veya filtreyi temizleyin.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("Tümü");
            }}
            className="mt-4 inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Tüm Uygulamaları Göster
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredApps.map((app) => {
            const status = STATUS_LABELS[app.status];
            return (
              <article
                key={app.slug}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:border-indigo-200 hover:shadow-md sm:p-8"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  {/* Sol: İkon & İçerik */}
                  <div className="flex-1 space-y-5">
                    <div className="flex flex-wrap items-start gap-4">
                      {app.iconImage ? (
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-900/10">
                          <Image
                            src={app.iconImage}
                            alt={`${app.name} uygulama ikonu`}
                            width={64}
                            height={64}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-md shadow-indigo-500/15"
                          style={{
                            background: `linear-gradient(135deg, ${app.accentFrom}, ${app.accentTo})`,
                          }}
                          aria-hidden="true"
                        >
                          {app.iconEmoji}
                        </div>
                      )}

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                            <Link
                              href={`/uygulamalar/${app.slug}`}
                              className="hover:text-indigo-600 transition-colors"
                            >
                              {app.name}
                            </Link>
                          </h2>

                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${status.bg}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                            {status.text}
                          </span>

                          {app.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              Öne Çıkan
                            </span>
                          )}
                        </div>

                        <p className="text-base font-medium text-slate-600">
                          {app.tagline}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Globe className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            {app.url.replace(/^https?:\/\//, "")}
                          </span>
                          <span>•</span>
                          <span>{app.category}</span>
                          <span>•</span>
                          <span>{app.pricing}</span>
                          <span>•</span>
                          <span>{app.platform}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      {app.description}
                    </p>

                    {/* Öne Çıkan Metrikler */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {app.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5"
                        >
                          <div className="text-[11px] font-medium text-slate-500">
                            {item.label}
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-slate-900">
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* İlk 3 Özellik */}
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {app.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Etiketler */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {app.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sağ: Aksiyon Butonları */}
                  <div className="flex shrink-0 flex-row gap-3 lg:w-52 lg:flex-col">
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 lg:flex-none"
                    >
                      <span>Uygulamayı Aç</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <Link
                      href={`/uygulamalar/${app.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 lg:flex-none"
                    >
                      <span>Detayları İncele</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {app.githubUrl && (
                      <a
                        href={app.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Kaynak Kodu</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
