import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { User } from "../users.types";

export function UserItem({
  user,
  selected,
  onSelect,
}: {
  user: User;
  selected: boolean;
  onSelect: () => void;
}) {
  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-muted ${selected ? "bg-muted" : ""}`}
    >
      <Avatar className="size-10">
        <AvatarFallback aria-hidden="true">{initials}</AvatarFallback>
      </Avatar>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{user.name}</span>
        <span className="block truncate text-xs text-muted-foreground">
          @{user.username}
        </span>
      </span>
      {selected && <span className="size-2 rounded-full bg-primary" />}
    </button>
  );
}
