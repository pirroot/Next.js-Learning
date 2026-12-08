import { getOneNews } from "@/lib/news";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
  params: Promise<{
    id: string;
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const news = await getOneNews(id);

  if (!news) {
    return { title: "News Not Found" };
  }

  return {
    title: news.title,
    description: news.content.slice(0, 160),

    openGraph: {
      title: news.title,
      description: news.content.slice(0, 160),
      type: "article",
    },
  };
}

async function NewsContent({ params }: Props) {
  const { id } = await params;

  const article = await getOneNews(id);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    datePublished: article.createdAt.toISOString(),
    publisher: {
      "@type": "Organization",
      name: "NovaNews",
    },
  };

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
    }}
  />;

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
