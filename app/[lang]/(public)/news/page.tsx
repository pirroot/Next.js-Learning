import NewsFilters from "@/components/News/NewsFilters";
import { getLocale, RouteParams } from "@/lib/i18n";
import { getLatestNews } from "@/lib/news";
import { NewType } from "@/types/news_type";
import Link from "next/link";
import { Suspense } from "react";

export default async function NewsPage({ params }: RouteParams) {
  const lang = await getLocale(params);
  const news = await getLatestNews();
  return (
    <main dir={lang === "fa" ? "rtl" : "ltr"}>
      <h1>{lang === "fa" ? "آخرین اخبار" : "Latest News"}</h1>
      <Link href="/news/news-1">مشاهده خبر شماره یک</Link>
      <Suspense fallback="در حال بارگذاری...">
        <NewsFilters />
        {/* <NewsList /> */}
        {news &&
          news.map((item: NewType) => (
            <Link key={item.id} href={`/news/${item.id}`}>
              <h2>{item.title}</h2>
              <p>{item.content}</p>
              <span>{item.createdAt.toLocaleDateString()}</span>
            </Link>
          ))}
      </Suspense>
    </main>
  );
}
