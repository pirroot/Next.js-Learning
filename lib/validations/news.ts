import z from "zod";

export const createNewsSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title is required" })
    .max(255, { message: "Title must be less than 255 characters" }),
  content: z
    .string()
    .min(3, { message: "Content is required" })
    .max(10000, { message: "Content must be less than 10000 characters" }),
  createdAt: z.date().optional(),
});

export type createNewsInput = z.infer<typeof createNewsSchema>;
