import { notFound } from "next/navigation";
import { Suspense } from "react";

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
    <section dir="rtl" className="w-full">
      <Suspense
        fallback={
          <div className="flex flex-col gap-4 py-6 animate-pulse">
            <div className="h-9 w-2/3 rounded-lg bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-5/6 rounded bg-muted" />
            <div className="h-4 w-3/4 rounded bg-muted" />
          </div>
        }
      >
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
    <article className="mx-auto flex max-w-2xl flex-col gap-5 py-6">
      <h1 className="text-3xl font-bold leading-tight text-foreground">
        {article.title}
      </h1>
      <p className="text-base leading-relaxed text-muted-foreground">
        {article.content}
      </p>
    </article>
  );
}
