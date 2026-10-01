"use client";

import { useEffect, useRef, useState } from "react";
import { evaluateListing } from "@/lib/api/listing";
import type { ListingEvaluation } from "@/types/pricing";

export type ListingCheckState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; result: ListingEvaluation }
  | { status: "error"; message: string };

function isLikelyListingUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return false;
    return /marktplaats\.nl|autoscout24\./i.test(url.hostname);
  } catch {
    return false;
  }
}

export function useListingChecker() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<ListingCheckState>({ status: "idle" });
  const controller = useRef<AbortController>(undefined);

  useEffect(() => () => controller.current?.abort(), []);

  const isValid = isLikelyListingUrl(url);

  const submit = async () => {
    if (!isValid) return;

    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setState({ status: "loading" });

    try {
      const result = await evaluateListing(url.trim(), current.signal);
      setState({ status: "success", result });
    } catch (error) {
      if (current.signal.aborted) return;
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  };

  const reset = () => {
    controller.current?.abort();
    setUrl("");
    setState({ status: "idle" });
  };

  return { url, setUrl, isValid, state, submit, reset };
}
