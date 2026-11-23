import Link from "next/link";

export default function NewsPage() {
  return (
    <main dir="rtl">
      <h1>آخرین اخبار</h1>

      <Link href="/news/news-1">مشاهده خبر شماره یک</Link>
    </main>
  );
}
