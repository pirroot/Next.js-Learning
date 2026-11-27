import { Suspense } from "react";
import { notFound } from "next/navigation";

const list = [
  {
    slug: "news-1",
    title: "خبر شماره یک",
    content: "محتوای خبر شماره یک",
  },
  {
    slug: "news-2",
    title: "خبر شماره دو",
    content: "محتوای خبر شماره دو",
  },
];

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default function NewsDetailPage({ params }: Props) {
  return (
    <section dir="rtl">
      <Suspense fallback={<p>در حال بارگذاری خبر...</p>}>
        <NewsContent params={params} />
      </Suspense>
    </section>
  );
}

async function NewsContent({ params }: Props) {
  const { slug } = await params;

  const article = list.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </article>
  );
}
