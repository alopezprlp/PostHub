import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import type { User } from "../users.types";
import { useDebouncedValue } from "../hooks/use-debounced-value";
import { UserItem } from "./user-item";
import { UserSearch } from "./user-search";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function UserList({
  users,
  selectedId,
  loading,
  error,
  search,
  onSearch,
  onSelect,
}: {
  users: User[];
  selectedId?: number;
  loading: boolean;
  error: boolean;
  search: string;
  onSearch: (value: string) => void;
  onSelect: (id: number) => void;
}) {
  const debouncedSearch = useDebouncedValue(search);
  const filtered = useMemo(
    () =>
      users.filter((user) =>
        `${user.name} ${user.username}`
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase()),
      ),
    [users, debouncedSearch],
  );
  return (
    <Card className="h-fit overflow-hidden" aria-busy={loading}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">People</h2>
            <CardDescription className="mt-1">
              Find someone to catch up with
            </CardDescription>
          </div>
          <Tooltip>
            <TooltipTrigger render={<Badge variant="outline" />}>
              {users.length}
            </TooltipTrigger>
            <TooltipContent>Total people in the community</TooltipContent>
          </Tooltip>
        </div>
        <UserSearch value={search} onChange={onSearch} />
      </CardHeader>
      <CardContent className="flex flex-col gap-1 px-3 pb-3">
        {loading && (
          <div role="status">
            <span className="sr-only">Loading people</span>
            <div aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="flex items-center gap-3 p-3">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {error && (
          <ErrorState
            title="Couldn’t load people"
            message="Check your connection and refresh to try again."
          />
        )}
        {!loading && !error && filtered.length === 0 && (
          <EmptyState
            title="No people found"
            description={
              debouncedSearch
                ? `No people match “${debouncedSearch}”.`
                : "There are no people to show."
            }
          />
        )}
        {filtered.map((user) => (
          <UserItem
            key={user.id}
            user={user}
            selected={selectedId === user.id}
            onSelect={() => onSelect(user.id)}
          />
        ))}
      </CardContent>
    </Card>
  );
}
