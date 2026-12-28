"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, UserRound, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const isMarket = pathname === "/" || pathname.startsWith("/uygulamalar");
  const isContact = pathname === "/iletisim";

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-slate-900 focus:outline-none"
          aria-label="salihefe.info ana sayfa"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-sm shadow-indigo-500/20 transition-transform duration-200 group-hover:scale-105">
            S
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight leading-none">
              {siteConfig.name}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-slate-500 leading-none">
              App Market
            </span>
          </div>
        </Link>

        <nav aria-label="Ana gezinme" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isMarket
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>Uygulamalar</span>
          </Link>

          <Link
            href="/iletisim"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isContact
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            <span>İletişim &amp; CV</span>
          </Link>

          <a
            href={siteConfig.author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <span>LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
