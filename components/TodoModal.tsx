"use client";

import { useEffect, useState } from "react";
import type { Todo, TodoFormData, User } from "@/types";
import { CloseIcon } from "./icons";

interface TodoModalProps {
  open: boolean;
  mode: "add" | "edit";
  todo?: Todo;
  users: User[];
  onClose: () => void;
  onSave: (data: TodoFormData) => void;
}

const fieldClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-white dark:placeholder:text-zinc-500";

export function TodoModal({
  open,
  mode,
  todo,
  users,
  onClose,
  onSave,
}: TodoModalProps) {
  const [title, setTitle] = useState("");
  const [userId, setUserId] = useState(users[0]?.id ?? 1);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (open) {
      if (mode === "edit" && todo) {
        setTitle(todo.title);
        setUserId(todo.userId);
        setCompleted(todo.completed);
      } else {
        setTitle("");
        setUserId(users[0]?.id ?? 1);
        setCompleted(false);
      }
    }
  }, [open, mode, todo, users]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), userId, completed });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="todo-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-sm dark:bg-black/60"
        onClick={onClose}
        aria-label="Close modal"
      />
      <div className="relative w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700/80 dark:bg-zinc-900">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="todo-modal-title" className="text-lg font-semibold text-zinc-900 dark:text-white">
            {mode === "add" ? "Add Todo" : "Edit Todo"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="todo-title" className="mb-1.5 block text-sm text-zinc-500 dark:text-zinc-400">
              Task title
            </label>
            <input
              id="todo-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="todo-user" className="mb-1.5 block text-sm text-zinc-500 dark:text-zinc-400">
              Assign to user
            </label>
            <select
              id="todo-user"
              value={userId}
              onChange={(e) => setUserId(Number(e.target.value))}
              className={fieldClass}
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-violet-600 focus:ring-violet-500 dark:border-zinc-600 dark:bg-zinc-800"
            />
            <span className="text-sm text-zinc-600 dark:text-zinc-300">Mark as completed</span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm text-zinc-600 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-500"
            >
              {mode === "add" ? "Add Todo" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
