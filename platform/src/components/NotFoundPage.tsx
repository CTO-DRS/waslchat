import type { Locale } from "./SiteChrome";

// Branded 404 (static, no client JS needed).
export default function NotFoundPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const base = ar ? "" : "/en";
  return (
    <main id="main" className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center px-4 py-24 text-center">
      <p className="text-7xl font-extrabold tracking-tight">
        <span className="fx-brand-gradient">404</span>
      </p>
      <h1 className="mt-4 text-2xl font-extrabold">
        {ar ? "هذه الصفحة غير موجودة" : "This page does not exist"}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        {ar
          ? "ربما نُقل الرابط أو كُتب خطأ. عد إلى الرئيسية أو حمّل التطبيق."
          : "The link may have moved or been mistyped. Head back home or download the app."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={base || "/"} className="wasl-grad inline-flex h-12 items-center rounded-full px-7 text-base font-bold text-white shadow-lg shadow-teal-500/35">
          {ar ? "الرئيسية" : "Home"}
        </a>
        <a href={`${base}/download`} className="inline-flex h-12 items-center rounded-full border px-7 text-base font-semibold">
          {ar ? "تحميل التطبيق" : "Download the app"}
        </a>
      </div>
    </main>
  );
}
