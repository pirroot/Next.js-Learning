import EditNewsForm from "@/components/News/edit-news-form";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditNewsPage({ params }: Props) {
  const { id } = await params;
  const newsId = Number(id);

  if (!Number.isInteger(newsId) || newsId <= 0) {
    notFound();
  }

  const news = await prisma.news.findUnique({
    where: { id: newsId },
  });

  if (!news) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-xl py-8">
      <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-foreground">Edit News</h1>
        <EditNewsForm news={news} />
      </div>
    </main>
  );
}
