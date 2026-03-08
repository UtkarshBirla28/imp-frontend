"use client";

import { useState, useCallback, useEffect } from "react";
import { restaurantsApi, assignmentsApi } from "@/lib/api";
import { restaurants as staticRestaurants } from "@/lib/data";
import type { Restaurant, DateAssignment } from "@/lib/types";

interface UsePlannerReturn {
  allRestaurants: Restaurant[];
  assignments: DateAssignment;
  assignedRestaurantIds: string[];
  assignedCount: number;
  isLoading: boolean;
  error: string | null;
  handleDragAssign: (dateKey: string, restaurant: Restaurant) => Promise<void>;
  handleRemove: (dateKey: string) => Promise<void>;
  handleAddRestaurant: (name: string) => Promise<Restaurant>;
}

export function usePlanner(): UsePlannerReturn {
  const [allRestaurants, setAllRestaurants] =
    useState<Restaurant[]>(staticRestaurants);
  const [assignments, setAssignments] = useState<DateAssignment>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      try {
        setIsLoading(true);
        setError(null);
        const [dbRestaurants, dbAssignments] = await Promise.all([
          restaurantsApi.getAll(),
          assignmentsApi.getAll(),
        ]);
        if (cancelled) return;
        setAllRestaurants(dbRestaurants);
        setAssignments(dbAssignments);
      } catch (err) {
        if (cancelled) return;
        console.error("[usePlanner] Failed to load data:", err);
        setAllRestaurants(staticRestaurants);
        setError("Could not connect to server. Changes won't be saved.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDragAssign = useCallback(
    async (dateKey: string, restaurant: Restaurant) => {
      // Optimistic update
      setAssignments((prev) => ({ ...prev, [dateKey]: restaurant }));
      try {
        await assignmentsApi.assign(dateKey, restaurant.id);
      } catch (err) {
        // Rollback
        console.error("[usePlanner] Failed to save assignment:", err);
        setAssignments((prev) => {
          const next = { ...prev };
          delete next[dateKey];
          return next;
        });
        setError("Failed to save assignment. Please try again.");
        setTimeout(() => setError(null), 4000);
      }
    },
    [],
  );

  const handleRemove = useCallback(async (dateKey: string) => {
    try {
      await assignmentsApi.remove(dateKey);

      setAssignments((prev) => {
        const next = { ...prev };
        delete next[dateKey];
        return next;
      });
    } catch (err) {
      console.error("[usePlanner] Failed to remove assignment:", err);
      setError("Failed to remove assignment. Please try again.");
      setTimeout(() => setError(null), 4000);
    }
  }, []);

  const handleAddRestaurant = useCallback(
    async (name: string): Promise<Restaurant> => {
      const created = await restaurantsApi.create({ name });
      setAllRestaurants((prev) => [...prev, created]);
      return created;
    },
    [],
  );

  const assignedRestaurantIds = Object.values(assignments)
    .filter(Boolean)
    .map((r) => r!.id);

  const assignedCount = Object.values(assignments).filter(Boolean).length;

  return {
    allRestaurants,
    assignments,
    assignedRestaurantIds,
    assignedCount,
    isLoading,
    error,
    handleDragAssign,
    handleRemove,
    handleAddRestaurant,
  };
}
