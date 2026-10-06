"use client";

import { useEffect, useRef, useState } from "react";
import { fetchHistory } from "@/lib/api/history";
import type { HistoryEntry } from "@/types/pricing";

export type HistoryState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; entries: HistoryEntry[] }
  | { status: "error"; message: string };

/** No request fires until `open()` is called — unlike the catalog, which the form needs
 * immediately, history is only useful once the user actually asks to see it. */
export function useHistory() {
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<HistoryState>({ status: "idle" });
  const controller = useRef<AbortController>(undefined);

  useEffect(() => () => controller.current?.abort(), []);

  const load = async () => {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setState({ status: "loading" });

    try {
      const entries = await fetchHistory(50, current.signal);
      setState({ status: "success", entries });
    } catch (error) {
      if (current.signal.aborted) return;
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  };

  const open = () => {
    setIsOpen(true);
    void load();
  };

  const close = () => {
    setIsOpen(false);
    controller.current?.abort();
  };

  return { isOpen, state, open, close, retry: load };
}
