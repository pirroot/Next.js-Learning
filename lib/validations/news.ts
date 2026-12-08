import { z } from "zod";

export const createNewsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters"),

  content: z.string().trim().min(10, "Content must be at least 10 characters"),
});

// برای ویرایش کامل خبر
export const updateNewsSchema = createNewsSchema;

// برای ویرایش بخشی از خبر
export const patchNewsSchema = createNewsSchema.partial();

export type CreateNewsInput = z.infer<typeof createNewsSchema>;
export type UpdateNewsInput = z.infer<typeof updateNewsSchema>;
export type PatchNewsInput = z.infer<typeof patchNewsSchema>;
