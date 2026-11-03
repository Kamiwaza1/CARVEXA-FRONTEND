"use client";

import { useEffect, useRef, useState } from "react";
import { fetchHistory } from "@/lib/api/history";
import type { HistoryEntry } from "@/types/pricing";

export type HistoryState =
  | { status: "loading" }
  | { status: "success"; entries: HistoryEntry[] }
  | { status: "error"; message: string };

/** Loads the visitor's own history on mount and again whenever `reload()` is called
 * (e.g. after a new listing check, so the new entry shows up straight away). */
export function useHistory() {
  // starts as "loading": the mount effect below fetches straight away
  const [state, setState] = useState<HistoryState>({ status: "loading" });
  const controller = useRef<AbortController>(undefined);

  // setState only ever runs in the promise callbacks, never synchronously
  const run = (signal: AbortSignal) =>
    fetchHistory(50, signal).then(
      (entries) => setState({ status: "success", entries }),
      (error: unknown) => {
        if (signal.aborted) return;
        setState({
          status: "error",
          message: error instanceof Error ? error.message : "Something went wrong",
        });
      },
    );

  const reload = () => {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setState({ status: "loading" });
    void run(current.signal);
  };

  useEffect(() => {
    const current = new AbortController();
    controller.current = current;
    void run(current.signal);
    return () => current.abort();
  }, []);

  return { state, reload };
}
