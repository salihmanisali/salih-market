import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold text-indigo-600">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
        Sayfa bulunamadı
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Uygulama marketine
        dönerek mevcut uygulamaları inceleyebilirsiniz.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Ana Sayfaya Dön</span>
      </Link>
    </div>
  );
}
