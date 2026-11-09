"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ListingResult } from "@/components/listing/ListingResult/ListingResult";
import { Notice } from "@/components/ui/Notice/Notice";
import { fetchListingResult } from "@/lib/api/listing";
import type { ListingEvaluation } from "@/types/pricing";
import styles from "./ResultView.module.css";

type ResultState =
  | { status: "loading" }
  | { status: "success"; result: ListingEvaluation }
  | { status: "error"; message: string };

/** A saved listing check on its own page: nothing but the result, so Print / Save PDF
 * produces just the result. */
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function ResultView({ id }: { id: string }) {
  const [state, setState] = useState<ResultState>({ status: "loading" });

  useEffect(() => {
    if (!UUID_PATTERN.test(id)) {
      // not a real id: no request, and the state is set from a callback to avoid a sync setState
      void Promise.resolve().then(() => setState({ status: "error", message: "That result doesn't exist." }));
      return;
    }
    const controller = new AbortController();
    fetchListingResult(id, controller.signal).then(
      (result) => setState({ status: "success", result }),
      (error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: "error", message: error instanceof Error ? error.message : "Something went wrong" });
      },
    );
    return () => controller.abort();
  }, [id]);

  return (
    <div className={styles.view}>
      <Link href="/" className={styles.back}>
        <ArrowLeft size={16} aria-hidden="true" />
        Check another listing
      </Link>

      {state.status === "loading" && <Notice aria-busy="true">Loading result…</Notice>}
      {state.status === "error" && <Notice tone="error">{state.message}</Notice>}
      {state.status === "success" && <ListingResult evaluation={state.result} />}
    </div>
  );
}
