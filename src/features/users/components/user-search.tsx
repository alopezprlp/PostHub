import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

export function UserSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative mt-2">
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        aria-label="Search users"
        placeholder="Search people…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="pl-9 pr-9"
      />
      {value && (
        <button
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
