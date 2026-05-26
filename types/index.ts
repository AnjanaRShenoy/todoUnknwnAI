export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

export type StatusFilter = "all" | "completed" | "pending";

export interface TodoFormData {
  title: string;
  userId: number;
  completed: boolean;
}
