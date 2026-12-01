import type { ReactNode } from "react";
import { MessageSquareText } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BackToTopButton } from "@/components/shared/back-to-top-button";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div id="home" className="min-h-screen bg-muted/30 text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:font-medium focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <TooltipProvider delay={250}>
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
              <Avatar aria-hidden="true" className="size-9">
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-screen outline-none"
        >
          {children}
        </main>
        <footer className="border-t bg-background">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-xs text-muted-foreground lg:px-8">
            <span>Made for the good conversations.</span>
            <span>POSTHUB © {new Date().getFullYear()}</span>
          </div>
        </footer>
        <BackToTopButton />
      </TooltipProvider>
    </div>
  );
}
