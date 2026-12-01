import { useEffect, useRef, useState } from "react";
import { Menu, Plus, Users } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AppLayout } from "@/components/layout/app-layout";
import { UserList } from "@/features/users/components/user-list";
import { useUsers } from "@/features/users/hooks/use-users";
import { usePosts } from "@/features/posts/hooks/use-posts";
import { useCreatePost } from "@/features/posts/hooks/use-create-post";
import { PostList } from "@/features/posts/components/post-list";
import { CreatePostDialog } from "@/features/posts/components/create-post-dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { PostForm } from "@/features/posts/posts.schema";

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number>();
  const [composerOpen, setComposerOpen] = useState(false);
  const [usersDrawerOpen, setUsersDrawerOpen] = useState(false);
  const usersQuery = useUsers();
  const users = usersQuery.data ?? [];
  const selectedUser = users.find((user) => user.id === selectedId) ?? users[0];
  const profileCardRef = useRef<HTMLDivElement>(null);
  const [profileCardStuck, setProfileCardStuck] = useState(false);

  useEffect(() => {
    function updateStickyState() {
      const top = profileCardRef.current?.getBoundingClientRect().top;
      setProfileCardStuck(top !== undefined && top >= 0 && top <= 0.5);
    }

    updateStickyState();
    window.addEventListener("scroll", updateStickyState, { passive: true });
    window.addEventListener("resize", updateStickyState);
    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
    };
  }, [selectedUser?.id]);

  const postsQuery = usePosts(selectedUser?.id);
  const posts = postsQuery.data ?? [];
  const createMutation = useCreatePost(selectedUser?.id ?? 0, () => {
    setComposerOpen(false);
    toast.success("Your post is live.");
  });

  async function createPost(values: PostForm) {
    try {
      await createMutation.mutateAsync(values);
    } catch {
      toast.error("Could not publish your post. Please try again.");
    }
  }

  function selectUser(id: number) {
    setSelectedId(id);
    setUsersDrawerOpen(false);
  }

  return (
    <AppLayout>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Your people, your stories
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Community feed
            </h1>
            <p className="mt-2 text-muted-foreground">
              Catch up with the people who make your day.
            </p>
          </div>
        </div>
        <div className="mb-5 lg:hidden">
          <Button variant="outline" onClick={() => setUsersDrawerOpen(true)}>
            <Menu data-icon="inline-start" />
            Choose person
            {selectedUser && (
              <span className="max-w-36 truncate text-muted-foreground">
                · {selectedUser.name}
              </span>
            )}
          </Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div
            className="hidden self-start lg:sticky lg:top-6 lg:block lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto lg:overscroll-contain"
            role="region"
            aria-label="Desktop user list"
          >
            <UserList
              users={users}
              selectedId={selectedUser?.id}
              loading={usersQuery.isLoading}
              error={usersQuery.isError}
              search={search}
              onSearch={setSearch}
              onSelect={selectUser}
            />
          </div>
          <section aria-label="User posts" className="min-w-0">
            {selectedUser && (
              <Card
                ref={profileCardRef}
                data-stuck={profileCardStuck}
                className="sticky top-0 z-40 mb-5 bg-card shadow-sm data-[stuck=true]:rounded-t-none lg:z-30"
              >
                <CardContent className="flex items-center gap-3 p-4 sm:gap-4 sm:p-6">
                  <div className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary font-medium sm:size-14 sm:text-lg">
                    {selectedUser.name
                      .split(" ")
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-base font-semibold sm:text-lg">
                      {selectedUser.name}
                    </h2>
                    <p className="truncate text-xs text-muted-foreground sm:text-sm">
                      {selectedUser.company.name} · @{selectedUser.username}
                    </p>
                  </div>
                  <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
                    <Users className="size-4" />
                    {posts.length} posts
                  </div>
                  <Button
                    size="sm"
                    className="shrink-0"
                    onClick={() => setComposerOpen(true)}
                    disabled={!selectedUser}
                  >
                    <Plus data-icon="inline-start" />
                    Add post
                  </Button>
                </CardContent>
              </Card>
            )}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">Recent posts</h2>
              <Tooltip>
                <TooltipTrigger render={<Badge variant="outline" />}>
                  {posts.length} posts
                </TooltipTrigger>
                <TooltipContent>
                  Posts loaded for {selectedUser?.name ?? "this person"}
                </TooltipContent>
              </Tooltip>
            </div>
            <PostList
              posts={posts}
              user={selectedUser}
              loading={postsQuery.isLoading}
              error={postsQuery.isError}
            />
          </section>
        </div>
      </section>
      <Drawer
        open={usersDrawerOpen}
        onOpenChange={setUsersDrawerOpen}
        swipeDirection="left"
      >
        <DrawerContent className="w-[min(88vw,22rem)] p-0">
          <DrawerHeader className="sr-only">
            <DrawerTitle>Choose a person</DrawerTitle>
            <DrawerDescription>
              Search the community and select someone to view their posts.
            </DrawerDescription>
          </DrawerHeader>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <UserList
              users={users}
              selectedId={selectedUser?.id}
              loading={usersQuery.isLoading}
              error={usersQuery.isError}
              search={search}
              onSearch={setSearch}
              onSelect={selectUser}
            />
          </div>
        </DrawerContent>
      </Drawer>
      {composerOpen && selectedUser && (
        <CreatePostDialog
          user={selectedUser}
          onClose={() => setComposerOpen(false)}
          onCreate={createPost}
        />
      )}
    </AppLayout>
  );
}
