"use client";

import { useEffect, useRef, useState } from "react";
import { evaluateListing } from "@/lib/api/listing";
import type { ListingEvaluation } from "@/types/pricing";

export type ListingCheckState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; result: ListingEvaluation }
  | { status: "error"; message: string };

/** What's wrong with the text in the search bar; null when it's empty or a usable listing link. */
export type UrlProblem = "not_a_url" | "unsupported_site";

function findUrlProblem(value: string): UrlProblem | null {
  const text = value.trim();
  if (text === "") return null;
  try {
    const url = new URL(text);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "not_a_url";
    return /marktplaats\.nl|autoscout24\./i.test(url.hostname) ? null : "unsupported_site";
  } catch {
    return "not_a_url";
  }
}

export function useListingChecker() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<ListingCheckState>({ status: "idle" });
  const controller = useRef<AbortController>(undefined);

  useEffect(() => () => controller.current?.abort(), []);

  const urlProblem = findUrlProblem(url);
  const isValid = url.trim() !== "" && urlProblem === null;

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

  return { url, setUrl, isValid, urlProblem, state, submit, reset };
}
