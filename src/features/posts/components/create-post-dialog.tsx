import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { postSchema, type PostForm } from "@/features/posts/posts.schema";
import type { User } from "@/features/users/users.types";

export function CreatePostDialog({
  user,
  onClose,
  onCreate,
}: {
  user: User;
  onClose: () => void;
  onCreate: (values: PostForm) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PostForm>({ resolver: zodResolver(postSchema) });
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create a post</DialogTitle>
          <DialogDescription>
            Share an update with {user.name}’s community.
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-5" onSubmit={handleSubmit(onCreate)}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="post-title">Title</Label>
            <Input
              id="post-title"
              placeholder="A thoughtful headline"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "post-title-error" : undefined}
              {...register("title")}
            />
            {errors.title && (
              <p
                id="post-title-error"
                className="text-sm text-destructive"
                role="alert"
              >
                {errors.title.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="post-body">Your post</Label>
            <Textarea
              id="post-body"
              placeholder="What’s on your mind?"
              rows={5}
              aria-invalid={!!errors.body}
              aria-describedby={errors.body ? "post-body-error" : undefined}
              {...register("body")}
            />
            {errors.body && (
              <p
                id="post-body-error"
                className="text-sm text-destructive"
                role="alert"
              >
                {errors.body.message}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Publishing…" : "Publish post"}
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
