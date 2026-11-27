import NewsFilters from "@/components/News/NewsFilters";
import Link from "next/link";
import { Suspense } from "react";

export default function NewsPage() {
  return (
    <main dir="rtl">
      <h1>آخرین اخبار</h1>
      <Link href="/news/news-1">مشاهده خبر شماره یک</Link>
      <Suspense fallback="در حال بارگذاری...">
        <NewsFilters />
      </Suspense>
    </main>
  );
}
