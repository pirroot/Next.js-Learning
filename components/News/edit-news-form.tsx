"use client";

import { updateNewsAction } from "../../app/[lang]/(public)/news/actions";

type Props = {
  news: {
    id: number;
    title: string;
    content: string;
  };
};

export default function EditNewsForm({ news }: Props) {
  const action = updateNewsAction.bind(null, news.id);

  return (
    <form action={action} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium text-foreground">
          Title
        </label>
        <input
          id="title"
          name="title"
          defaultValue={news.title}
          required
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="content"
          className="text-sm font-medium text-foreground"
        >
          Content
        </label>
        <textarea
          id="content"
          name="content"
          defaultValue={news.content}
          required
          rows={5}
          className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
        >
          Update News
        </button>
      </div>
    </form>
  );
}
