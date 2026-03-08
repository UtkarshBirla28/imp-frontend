import type { Restaurant, DateAssignment,Promise as PromiseType  } from "@/lib/types";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });

  const json = await res
    .json()
    .catch(() => ({ success: false, message: "Invalid JSON response" }));

  if (!res.ok || !json.success) {
    throw new ApiError(
      res.status,
      json.message ?? `Request failed: ${res.status}`,
    );
  }

  return json.data as T;
}

export interface AppState {
  id: string;
  proposalAccepted: boolean;
  updatedAt: string;
}

export const stateApi = {
  get: () => req<AppState>("/state"),
  setProposalAccepted: (accepted: boolean) =>
    req<AppState>("/state", {
      method: "PATCH",
      body: JSON.stringify({ proposalAccepted: accepted }),
    }),
};

export const restaurantsApi = {
  getAll: () => req<Restaurant[]>("/restaurants"),
  create: (data: { name: string; cuisine?: string; image?: string }) =>
    req<Restaurant>("/restaurants", {
      method: "POST",
      body: JSON.stringify({
        name: data.name,
        cuisine: data.cuisine ?? "Indian",
        image:
          "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=400&h=300&fit=crop",
        isCustom: true,
      }),
    }),
  delete: (id: string) => req<void>(`/restaurants/${id}`, { method: "DELETE" }),
};

export const assignmentsApi = {
  getAll: () => req<DateAssignment>("/assignments"),
  assign: (dateKey: string, restaurantId: string) =>
    req("/assignments", {
      method: "POST",
      body: JSON.stringify({ dateKey, restaurantId }),
    }),
  remove: (dateKey: string) =>
    req(`/assignments/${encodeURIComponent(dateKey)}`, { method: "DELETE" }),
  clearAll: () => req("/assignments", { method: "DELETE" }),
};

export const promisesApi = {
  getAll: () => req<PromiseType[]>("/promises"),
  create: (text: string) =>
    req<PromiseType>("/promises", { method: "POST", body: JSON.stringify({ text }) }),
  toggleCompleted: (id: string, completed: boolean) =>
    req<PromiseType>(`/promises/${id}`, { method: "PATCH", body: JSON.stringify({ completed }) }),
  delete: (id: string) => req<void>(`/promises/${id}`, { method: "DELETE" }),
};
