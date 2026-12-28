import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="font-medium text-slate-700">
            © {year} {siteConfig.name} • {siteConfig.author.name}
          </p>
          <p className="text-xs text-slate-400">
            Self-hosted uygulama kataloğu ve kişisel portföy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/"
            className="transition-colors hover:text-slate-900"
          >
            Uygulamalar
          </Link>
          <Link
            href="/iletisim"
            className="transition-colors hover:text-slate-900"
          >
            İletişim &amp; CV
          </Link>
          <a
            href={siteConfig.author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-900"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-900"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
