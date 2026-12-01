import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../posts.api";

export function usePosts(userId: number | undefined) {
  return useQuery({
    queryKey: ["posts", userId],
    queryFn: () => getPosts(userId!),
    enabled: userId !== undefined,
  });
}
