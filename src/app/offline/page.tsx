import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff, RefreshCw } from "lucide-react";

export const metadata: Metadata = {
  title: "Çevrimdışı",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <WifiOff className="h-8 w-8" aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900">
        İnternet bağlantısı yok
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Şu anda çevrimdışısınız. Bağlantınız geri geldiğinde sayfayı yenileyerek
        salihefe.info uygulamalarına erişmeye devam edebilirsiniz.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        <span>Tekrar Dene</span>
      </Link>
    </div>
  );
}
