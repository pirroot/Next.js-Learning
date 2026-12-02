"use server";

import prisma from "@/lib/prisma";
import { createNewsSchema } from "@/lib/validations/news";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type NewsFormState = {
  success: boolean;
  errors?: {
    title: string[];
    content: string[];
  };
};

export async function createNewsAction(
  _prevState: NewsFormState,
  formData: FormData,
): Promise<NewsFormState> {
  const result = createNewsSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  await prisma.news.create({
    data: {
      title: result.data.title,
      content: result.data.content,
    },
  });

  revalidatePath("/news");
  redirect("/news");
}
