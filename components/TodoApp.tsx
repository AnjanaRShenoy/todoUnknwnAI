"use client";

import { useCallback, useState } from "react";
import type { Todo, TodoFormData } from "@/types";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { useTodos } from "@/hooks/useTodos";
import { FilterBar } from "./FilterBar";
import { Header } from "./Header";
import { PageLoader } from "./Loader";
import { StatsCards } from "./StatsCards";
import { TodoModal } from "./TodoModal";
import { TodoTable } from "./TodoTable";

export function TodoApp() {
  const {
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
    statusFilter,
    setStatusFilter,
    userFilter,
    setUserFilter,
    clearFilters,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
  } = useTodos();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editingTodo, setEditingTodo] = useState<Todo | undefined>();

  const { sentinelRef } = useInfiniteScroll({
    hasMore,
    isLoading: loadingMore,
    onLoadMore: loadMore,
  });

  const openAddModal = useCallback(() => {
    setModalMode("add");
    setEditingTodo(undefined);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((todo: Todo) => {
    setModalMode("edit");
    setEditingTodo(todo);
    setModalOpen(true);
  }, []);

  const handleSave = useCallback(
    (data: TodoFormData) => {
      if (modalMode === "add") {
        addTodo(data);
      } else if (editingTodo) {
        updateTodo(editingTodo.id, data);
      }
    },
    [modalMode, editingTodo, addTodo, updateTodo],
  );

  const handleDelete = useCallback(
    (id: number) => {
      if (window.confirm("Are you sure you want to delete this todo?")) {
        deleteTodo(id);
      }
    },
    [deleteTodo],
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-[#0f1117]">
        <Header onAddClick={() => {}} />
        <PageLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 dark:bg-[#0f1117]">
        <p className="mb-4 text-red-600 dark:text-red-400">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg bg-violet-600 px-4 py-2 text-sm text-white hover:bg-violet-500"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#0f1117] dark:text-zinc-100">
      <Header onAddClick={openAddModal} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <StatsCards
          total={stats.total}
          completed={stats.completed}
          pending={stats.pending}
          completedPct={stats.completedPct}
          pendingPct={stats.pendingPct}
          users={stats.users}
        />

        <FilterBar
          search={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          userFilter={userFilter}
          onUserChange={setUserFilter}
          users={users}
          onClear={clearFilters}
        />

        <TodoTable
          todos={visibleTodos}
          userMap={userMap}
          totalFiltered={filteredTodos.length}
          hasMore={hasMore}
          loadingMore={loadingMore}
          sentinelRef={sentinelRef}
          onToggle={toggleComplete}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />
      </main>

      <TodoModal
        open={modalOpen}
        mode={modalMode}
        todo={editingTodo}
        users={users}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
