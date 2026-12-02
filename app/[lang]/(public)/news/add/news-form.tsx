"use client";

import { useActionState } from "react";
import { createNewsAction } from "../actions";

const initialState = {
  success: false,
};

export default function NewsForm() {
  const [state, formAction, pending] = useActionState(
    createNewsAction,
    initialState,
  );

  return (
    <form action={formAction}>
      <div>
        <label htmlFor="title">Title</label>

        <input id="title" name="title" type="text" />

        {state.errors?.title?.map((error) => (
          <p key={error}>{error}</p>
        ))}
      </div>

      <div>
        <label htmlFor="content">Content</label>

        <textarea id="content" name="content" />

        {state.errors?.content?.map((error) => (
          <p key={error}>{error}</p>
        ))}
      </div>

      <button type="submit" disabled={pending}>
        {pending ? "Creating..." : "Create News"}
      </button>
    </form>
  );
}
