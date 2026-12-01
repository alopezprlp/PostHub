import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../posts.api";
import type { CreatePostInput, Post } from "../posts.types";

export function useCreatePost(userId: number, onCreated: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: Omit<CreatePostInput, "userId">) =>
      createPost({ ...values, userId }),
    onSuccess: (post) => {
      queryClient.setQueryData<Post[]>(["posts", userId], (current = []) => [
        { ...post, id: Date.now() },
        ...current,
      ]);
      onCreated();
    },
  });
}
