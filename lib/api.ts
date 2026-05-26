import type { Todo, User } from "@/types";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://jsonplaceholder.typicode.com";

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${path}: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export function fetchTodos(): Promise<Todo[]> {
  return fetchJson<Todo[]>("/todos");
}

export function fetchUsers(): Promise<User[]> {
  return fetchJson<User[]>("/users");
}
