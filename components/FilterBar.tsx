"use client";

import type { StatusFilter, User } from "@/types";
import { SearchIcon } from "./icons";

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  userFilter: number | "all";
  onUserChange: (value: number | "all") => void;
  users: User[];
  onClear: () => void;
}

const inputClass =
  "rounded-lg border border-zinc-300 bg-white py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-100 dark:placeholder:text-zinc-500";

export function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  userFilter,
  onUserChange,
  users,
  onClear,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:shadow-none">
      <div className="relative w-full sm:min-w-[200px] sm:flex-1">
        <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
        <input
          type="search"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className={`w-full pl-10 pr-4 ${inputClass}`}
        />
      </div>

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
        className={`w-full px-3 sm:w-auto ${inputClass}`}
        aria-label="Filter by status"
      >
        <option value="all">Status: All</option>
        <option value="pending">Status: Pending</option>
        <option value="completed">Status: Completed</option>
      </select>

      <select
        value={userFilter}
        onChange={(e) => {
          const v = e.target.value;
          onUserChange(v === "all" ? "all" : Number(v));
        }}
        className={`w-full px-3 sm:max-w-[200px] sm:w-auto ${inputClass}`}
        aria-label="Filter by user"
      >
        <option value="all">User: All</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onClear}
        className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm text-zinc-600 transition hover:bg-zinc-100 sm:w-auto dark:border-zinc-700/80 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        Clear Filters
      </button>
    </div>
  );
}
