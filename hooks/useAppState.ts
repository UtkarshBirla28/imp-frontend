"use client";

import { useState, useEffect, useCallback } from "react";
import { stateApi } from "@/lib/api";

interface UseAppStateReturn {
  accepted: boolean;
  isCheckingState: boolean;
  handleAccept: () => Promise<void>;
}

export function useAppState(): UseAppStateReturn {
  const [accepted, setAccepted] = useState(false);
  const [isCheckingState, setIsCheckingState] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function checkState() {
      try {
        const state = await stateApi.get();
        if (!cancelled && state.proposalAccepted) {
          setAccepted(true);
        }
      } catch (err) {
        console.error("[useAppState] Could not load app state:", err);
      } finally {
        if (!cancelled) setIsCheckingState(false);
      }
    }

    checkState();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAccept = useCallback(async () => {
    setAccepted(true); // optimistic
    try {
      await stateApi.setProposalAccepted(true);
    } catch (err) {
      console.error(
        "[useAppState] Failed to persist proposal acceptance:",
        err,
      );
      // Don't roll back — let her through regardless
    }
  }, []);

  return { accepted, isCheckingState, handleAccept };
}
