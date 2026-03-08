"use client";

import { useState, useEffect, useCallback } from "react";
import { promisesApi } from "@/lib/api";
import { defaultPromises } from "@/lib/data";
import type { Promise as PromiseType } from "@/lib/types";

interface UsePromisesReturn {
  promises: PromiseType[];
  isLoading: boolean;
  error: string | null;
  handleAdd: (text: string) => Promise<void>;
  handleToggle: (id: string) => Promise<void>;
  handleDelete: (id: string) => Promise<void>;
}

export function usePromises(): UsePromisesReturn {
  const [promises, setPromises] = useState<PromiseType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setIsLoading(true);
        const data = await promisesApi.getAll();
        if (!cancelled) setPromises(data);
      } catch (err) {
        if (!cancelled) {
          console.error("[usePromises] Failed to load:", err);
          const now = new Date().toISOString();
          setPromises(defaultPromises.map((p) => ({ ...p, isCustom: false, createdAt: now, updatedAt: now })));
          setError("Could not connect to server. Changes won't be saved.");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  // Non-optimistic — need real DB id back
  const handleAdd = useCallback(async (text: string) => {
    try {
      const created = await promisesApi.create(text);
      setPromises((prev) => [...prev, created]);
    } catch (err) {
      console.error("[usePromises] Failed to add:", err);
      setError("Failed to add promise. Please try again.");
      setTimeout(() => setError(null), 4000);
      throw err;
    }
  }, []);

  // Optimistic toggle
  const handleToggle = useCallback(async (id: string) => {
    let prevCompleted: boolean | undefined;
    setPromises((prev) =>
      prev.map((p) => {
        if (p.id === id) { prevCompleted = p.completed; return { ...p, completed: !p.completed, updatedAt: new Date().toISOString() }; }
        return p;
      })
    );
    try {
      await promisesApi.toggleCompleted(id, !prevCompleted);
    } catch (err) {
      console.error("[usePromises] Failed to toggle:", err);
      setPromises((prev) => prev.map((p) => p.id === id ? { ...p, completed: prevCompleted ?? p.completed } : p));
      setError("Failed to update promise. Please try again.");
      setTimeout(() => setError(null), 4000);
    }
  }, []);

  // Optimistic delete with rollback
  const handleDelete = useCallback(async (id: string) => {
    let snapshot: PromiseType | undefined;
    let snapshotIndex = -1;
    setPromises((prev) => {
      snapshotIndex = prev.findIndex((p) => p.id === id);
      snapshot = prev[snapshotIndex];
      return prev.filter((p) => p.id !== id);
    });
    try {
      await promisesApi.delete(id);
    } catch (err) {
      console.error("[usePromises] Failed to delete:", err);
      if (snapshot) {
        setPromises((prev) => { const next = [...prev]; next.splice(snapshotIndex, 0, snapshot!); return next; });
      }
      setError("Failed to delete promise. Please try again.");
      setTimeout(() => setError(null), 4000);
    }
  }, []);

  return { promises, isLoading, error, handleAdd, handleToggle, handleDelete };
}