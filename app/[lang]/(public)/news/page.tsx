import NewsFilters from "@/components/News/NewsFilters";
import NewsList from "@/components/News/NewsList";
import { getLocale, RouteParams } from "@/lib/i18n";
import { getLatestNews } from "@/lib/news";
import Link from "next/link";
import { Suspense } from "react";

export default async function NewsPage({ params }: RouteParams) {
  const lang = await getLocale(params);
  const news = await getLatestNews();

  return (
    <main dir={lang === "fa" ? "rtl" : "ltr"} className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {lang === "fa" ? "آخرین اخبار" : "Latest News"}
        </h1>
        <Link
          href="/news/news-1"
          className="inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          {lang === "fa" ? "مشاهده خبر شماره یک" : "View news #1"}
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 rounded-xl bg-muted" />
            ))}
          </div>
        }
      >
        <NewsFilters />
        <NewsList news={news} />
      </Suspense>
    </main>
  );
}
