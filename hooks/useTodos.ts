"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchTodos, fetchUsers } from "@/lib/api";
import { PAGE_SIZE } from "@/lib/constants";
import type { StatusFilter, Todo, TodoFormData, User } from "@/types";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [headerSearch, setHeaderSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [userFilter, setUserFilter] = useState<number | "all">("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [nextId, setNextId] = useState(1001);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [todosData, usersData] = await Promise.all([
          fetchTodos(),
          fetchUsers(),
        ]);
        if (!cancelled) {
          setTodos(todosData);
          setUsers(usersData);
          const maxId = Math.max(...todosData.map((t) => t.id), 0);
          setNextId(maxId + 1);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load todos");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const combinedSearch = headerSearch.trim() || searchQuery.trim();

  const filteredTodos = useMemo(() => {
    const q = combinedSearch.toLowerCase();
    return todos.filter((todo) => {
      if (statusFilter === "completed" && !todo.completed) return false;
      if (statusFilter === "pending" && todo.completed) return false;
      if (userFilter !== "all" && todo.userId !== userFilter) return false;
      if (q && !todo.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [todos, combinedSearch, statusFilter, userFilter]);

  const visibleTodos = useMemo(
    () => filteredTodos.slice(0, visibleCount),
    [filteredTodos, visibleCount],
  );

  const hasMore = visibleCount < filteredTodos.length;

  const loadMore = useCallback(() => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((c) => Math.min(c + PAGE_SIZE, filteredTodos.length));
      setLoadingMore(false);
    }, 400);
  }, [hasMore, loadingMore, filteredTodos.length]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [combinedSearch, statusFilter, userFilter]);

  const stats = useMemo(() => {
    const completed = todos.filter((t) => t.completed).length;
    const pending = todos.length - completed;
    const uniqueUsers = new Set(todos.map((t) => t.userId)).size;
    const pct =
      todos.length > 0 ? Math.round((completed / todos.length) * 100) : 0;
    const pendingPct = todos.length > 0 ? 100 - pct : 0;
    return {
      total: todos.length,
      completed,
      pending,
      completedPct: pct,
      pendingPct,
      users: uniqueUsers,
    };
  }, [todos]);

  const userMap = useMemo(
    () => new Map(users.map((u) => [u.id, u])),
    [users],
  );

  const addTodo = useCallback(
    (data: TodoFormData) => {
      const newTodo: Todo = {
        id: nextId,
        userId: data.userId,
        title: data.title.trim(),
        completed: data.completed,
      };
      setTodos((prev) => [newTodo, ...prev]);
      setNextId((id) => id + 1);
    },
    [nextId],
  );

  const updateTodo = useCallback((id: number, data: Partial<TodoFormData>) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              ...(data.title !== undefined && { title: data.title.trim() }),
              ...(data.userId !== undefined && { userId: data.userId }),
              ...(data.completed !== undefined && {
                completed: data.completed,
              }),
            }
          : t,
      ),
    );
  }, []);

  const deleteTodo = useCallback((id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleComplete = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    );
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setHeaderSearch("");
    setStatusFilter("all");
    setUserFilter("all");
  }, []);

  return {
    todos,
    users,
    userMap,
    loading,
    loadingMore,
    error,
    stats,
    filteredTodos,
    visibleTodos,
    hasMore,
    loadMore,
    searchQuery,
    setSearchQuery,
    headerSearch,
    setHeaderSearch,
    statusFilter,
    setStatusFilter,
    userFilter,
    setUserFilter,
    clearFilters,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
  };
}
