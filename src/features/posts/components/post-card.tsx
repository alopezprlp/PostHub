import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Post } from "../posts.types";
import type { User } from "@/features/users/users.types";

export function PostCard({ post, user }: { post: Post; user: User }) {
  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="size-9">
            <AvatarFallback aria-hidden="true">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-muted-foreground">@{user.username}</p>
          </div>
          <Badge variant="secondary">Post</Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <h3 className="mb-2 text-lg font-semibold capitalize leading-snug">
          {post.title}
        </h3>
        <p className="whitespace-pre-line text-sm leading-6 text-muted-foreground">
          {post.body}
        </p>
      </CardContent>
    </Card>
  );
}
