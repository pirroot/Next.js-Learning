"use client";

import { deleteNewsAction } from "@/app/[lang]/(public)/news/actions";
import { NewType } from "@/types/news_type";
import { Pencil, Trash } from "lucide-react";
import Link from "next/link";
import { startTransition, useOptimistic } from "react";

export default function NewsList({ news }: { news: NewType[] }) {
  const [optimisticNews, removeOptimistically] = useOptimistic(
    news,
    (currentNews, deletedId: number) =>
      currentNews.filter((item) => item.id !== deletedId),
  );

  function handleDelete(id: number) {
    startTransition(() => {
      removeOptimistically(id);
      deleteNewsAction(id);
    });
  }

  if (optimisticNews.length === 0) {
    return (
      <div className="my-10 rounded-xl border border-dashed border-border p-10 text-center text-muted-foreground">
        No news found.
      </div>
    );
  }

  return (
    <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {optimisticNews.map((item) => (
        <div
          key={item.id}
          className="group flex flex-col justify-between rounded-xl border border-border bg-background p-4 transition hover:border-primary/50 hover:shadow-md"
        >
          <div className="flex flex-col gap-2">
            <h2 className="line-clamp-2 text-base font-semibold text-foreground">
              {item.title}
            </h2>
            <p className="line-clamp-3 text-sm text-muted-foreground">
              {item.content}
            </p>
            <span className="text-xs text-muted-foreground">
              {item.createdAt.toLocaleDateString()}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
            <div className="flex items-center gap-2">
              <Link
                href={`/news/${item.id}/edit`}
                className="rounded-md p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Edit"
              >
                <Pencil className="h-4 w-4" />
              </Link>
              <button
                onClick={() => handleDelete(item.id)}
                className="rounded-md p-2 text-muted-foreground transition hover:bg-red-500/10 hover:text-red-600"
                aria-label="Delete"
              >
                <Trash className="h-4 w-4" />
              </button>
            </div>

            <Link
              href={`/news/${item.id}`}
              className="text-xs font-medium text-primary hover:underline"
            >
              View
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
