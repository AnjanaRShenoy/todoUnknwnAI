"use client";

import type { RefObject } from "react";
import type { Todo, User } from "@/types";
import { CheckIcon, PencilIcon, TrashIcon } from "./icons";
import { Loader } from "./Loader";

interface TodoTableProps {
  todos: Todo[];
  userMap: Map<number, User>;
  totalFiltered: number;
  hasMore: boolean;
  loadingMore: boolean;
  sentinelRef: RefObject<HTMLDivElement | null>;
  onToggle: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StatusBadge({ completed }: { completed: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
        completed
          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
          : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
      }`}
    >
      {completed ? "Completed" : "Pending"}
    </span>
  );
}

function TodoActions({
  todo,
  onEdit,
  onDelete,
  align = "end",
}: {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
  align?: "start" | "end";
}) {
  return (
    <div
      className={`flex items-center gap-2 ${align === "end" ? "justify-end" : "justify-start"}`}
    >
      <button
        type="button"
        onClick={() => onEdit(todo)}
        className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-violet-600 dark:hover:bg-zinc-800 dark:hover:text-violet-400"
        aria-label={`Edit todo ${todo.id}`}
      >
        <PencilIcon />
      </button>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="rounded-lg p-2 text-zinc-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10 dark:hover:text-red-400"
        aria-label={`Delete todo ${todo.id}`}
      >
        <TrashIcon />
      </button>
    </div>
  );
}

function UserBlock({ user, userId }: { user?: User; userId: number }) {
  if (!user) {
    return <span className="text-sm text-zinc-500">User #{userId}</span>;
  }
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-medium text-violet-700 dark:bg-violet-600/20 dark:text-violet-300">
        {getInitials(user.name)}
      </div>
      <div className="min-w-0">
        <p className="font-medium text-zinc-800 dark:text-zinc-200">{user.name}</p>
        <p className="truncate text-xs text-zinc-500">{user.email}</p>
      </div>
    </div>
  );
}

function TaskBlock({
  todo,
  onToggle,
}: {
  todo: Todo;
  onToggle: (id: number) => void;
}) {
  return (
    <div className="flex items-start gap-3">
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
          todo.completed
            ? "border-violet-500 bg-violet-600 text-white"
            : "border-zinc-300 hover:border-violet-500 dark:border-zinc-600"
        }`}
        aria-label={todo.completed ? "Mark as pending" : "Mark as completed"}
      >
        {todo.completed && <CheckIcon className="h-3 w-3" />}
      </button>
      <div className="min-w-0 flex-1">
        <p
          className={`break-words font-medium text-zinc-900 dark:text-zinc-100 ${
            todo.completed ? "line-through text-zinc-400 dark:text-zinc-500" : ""
          }`}
        >
          {todo.title}
        </p>
        <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">#{todo.id}</p>
      </div>
    </div>
  );
}

function TodoCard({
  todo,
  user,
  onToggle,
  onEdit,
  onDelete,
}: {
  todo: Todo;
  user?: User;
  onToggle: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <article className="space-y-4 border-b border-zinc-100 px-4 py-4 last:border-b-0 dark:border-zinc-800/60">
      <TaskBlock todo={todo} onToggle={onToggle} />

      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">User</p>
        <UserBlock user={user} userId={todo.userId} />
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">Status</p>
        <StatusBadge completed={todo.completed} />
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">Actions</p>
        <TodoActions todo={todo} onEdit={onEdit} onDelete={onDelete} align="start" />
      </div>
    </article>
  );
}

function TableFooter({
  showingStart,
  showingEnd,
  totalFiltered,
  hasMore,
  loadingMore,
  todosLength,
  sentinelRef,
}: {
  showingStart: number;
  showingEnd: number;
  totalFiltered: number;
  hasMore: boolean;
  loadingMore: boolean;
  todosLength: number;
  sentinelRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <>
      <div
        ref={sentinelRef}
        className="flex flex-col items-center justify-center border-t border-zinc-100 py-4 dark:border-zinc-800/60"
      >
        {loadingMore && <Loader size="sm" label="Loading more tasks..." />}
        {!hasMore && todosLength > 0 && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500">All tasks loaded</p>
        )}
      </div>

      <div className="flex flex-col gap-1 border-t border-zinc-200 px-4 py-3 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-zinc-800/80">
        <span>
          Showing {showingStart} to {showingEnd} of {totalFiltered} tasks
        </span>
        {hasMore && !loadingMore && (
          <span className="text-zinc-400 dark:text-zinc-600">Scroll down to load more</span>
        )}
      </div>
    </>
  );
}

export function TodoTable({
  todos,
  userMap,
  totalFiltered,
  hasMore,
  loadingMore,
  sentinelRef,
  onToggle,
  onEdit,
  onDelete,
}: TodoTableProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white py-16 text-center shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:shadow-none">
        <p className="text-zinc-500 dark:text-zinc-400">No todos match your filters.</p>
      </div>
    );
  }

  const showingEnd = todos.length;
  const showingStart = totalFiltered > 0 ? 1 : 0;

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:shadow-none">
      {/* Mobile: stacked cards */}
      <div className="md:hidden">
        {todos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            user={userMap.get(todo.userId)}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-xs uppercase tracking-wide text-zinc-500 dark:border-zinc-800/80">
              <th className="px-5 py-3.5 font-medium">Task</th>
              <th className="px-5 py-3.5 font-medium">User</th>
              <th className="px-5 py-3.5 font-medium">Status</th>
              <th className="px-5 py-3.5 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
            {todos.map((todo) => {
              const user = userMap.get(todo.userId);
              return (
                <tr
                  key={todo.id}
                  className="transition hover:bg-zinc-50 dark:hover:bg-zinc-800/30"
                >
                  <td className="px-5 py-4">
                    <TaskBlock todo={todo} onToggle={onToggle} />
                  </td>
                  <td className="px-5 py-4">
                    <UserBlock user={user} userId={todo.userId} />
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge completed={todo.completed} />
                  </td>
                  <td className="px-5 py-4">
                    <TodoActions
                      todo={todo}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <TableFooter
        showingStart={showingStart}
        showingEnd={showingEnd}
        totalFiltered={totalFiltered}
        hasMore={hasMore}
        loadingMore={loadingMore}
        todosLength={todos.length}
        sentinelRef={sentinelRef}
      />
    </div>
  );
}
