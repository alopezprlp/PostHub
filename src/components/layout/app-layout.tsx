import type { ReactNode } from "react";
import { MessageSquareText } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BackToTopButton } from "@/components/shared/back-to-top-button";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-muted/30 text-foreground">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-3 font-semibold tracking-tight"
            aria-label="PostHub home"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <MessageSquareText />
            </span>
            posthub<span className="text-muted-foreground">.</span>
          </a>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-secondary px-3 py-1 text-xs font-medium sm:inline-flex">
              COMMUNITY
            </span>
            <Avatar className="size-9">
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-xs text-muted-foreground lg:px-8">
          <span>Made for the good conversations.</span>
          <span>POSTHUB © 2026</span>
        </div>
      </footer>
      <BackToTopButton />
    </main>
  );
}
