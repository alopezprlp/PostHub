import { z } from "zod";

export const postSchema = z.object({
  title: z.string().trim().min(1, "A title is required."),
  body: z.string().trim().min(1, "Write something before publishing."),
});
export type PostForm = z.infer<typeof postSchema>;
