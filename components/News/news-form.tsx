"use client";

import SubmitButton from "@/components/News/SubmitButton";
import { useActionState } from "react";
import { createNewsAction } from "../../app/[lang]/(public)/news/actions";

const initialState = {
  success: false,
};

export default function NewsForm() {
  const [state, formAction] = useActionState(createNewsAction, initialState);

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium text-foreground">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          aria-invalid={!!state.errors?.title}
          aria-describedby={state.errors?.title ? "title-error" : undefined}
          className={`w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none transition focus:ring-2 ${
            state.errors?.title
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-border focus:border-primary focus:ring-primary/20"
          }`}
        />
        {state.errors?.title?.map((error) => (
          <p key={error} id="title-error" className="text-xs text-red-500">
            {error}
          </p>
        ))}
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
          rows={5}
          aria-invalid={!!state.errors?.content}
          aria-describedby={state.errors?.content ? "content-error" : undefined}
          className={`w-full resize-none rounded-lg border bg-background px-3 py-2 text-sm outline-none transition focus:ring-2 ${
            state.errors?.content
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-border focus:border-primary focus:ring-primary/20"
          }`}
        />
        {state.errors?.content?.map((error) => (
          <p key={error} id="content-error" className="text-xs text-red-500">
            {error}
          </p>
        ))}
      </div>

      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
