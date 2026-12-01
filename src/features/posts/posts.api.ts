import type { CreatePostInput, Post } from "./posts.types";
import { apiRequest } from "@/lib/api-client";

export const getPosts = (userId: number) =>
  apiRequest<Post[]>(`/posts?userId=${userId}`);
export const createPost = (post: CreatePostInput) =>
  apiRequest<Post>("/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
