import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import type { Post } from "../posts.types";
import type { User } from "@/features/users/users.types";
import { PostCard } from "./post-card";

export function PostList({
  posts,
  user,
  loading,
  error,
}: {
  posts: Post[];
  user?: User;
  loading: boolean;
  error: boolean;
}) {
  if (!user)
    return (
      <Card>
        <CardContent className="py-16 text-center text-muted-foreground">
          Select a person to see their posts.
        </CardContent>
      </Card>
    );
  if (loading)
    return (
      <div role="status" aria-busy="true">
        <span className="sr-only">Loading posts</span>
        <div aria-hidden="true" className="flex flex-col gap-4">
          {Array.from({ length: 3 }, (_, index) => (
            <Card key={index}>
              <CardContent className="flex flex-col gap-3 p-6">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  if (error)
    return (
      <ErrorState
        title="Couldn’t load posts"
        message="We couldn’t fetch this person’s posts. Please try again."
      />
    );
  if (!posts.length)
    return (
      <EmptyState
        title="No posts yet"
        description="Start the conversation with a post of your own."
      />
    );
  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} user={user} />
      ))}
    </div>
  );
}
