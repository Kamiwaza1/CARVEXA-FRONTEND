"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { HistoryList } from "@/components/history/HistoryList/HistoryList";
import { ListingResult } from "@/components/listing/ListingResult/ListingResult";
import { ListingSearchBar } from "@/components/listing/ListingSearchBar/ListingSearchBar";
import { Notice } from "@/components/ui/Notice/Notice";
import { useHistory } from "@/hooks/useHistory";
import { useListingChecker } from "@/hooks/useListingChecker";
import styles from "./ListingCheckView.module.css";

export function ListingCheckView() {
  const listingChecker = useListingChecker();
  const { state } = listingChecker;
  const history = useHistory();
  const router = useRouter();

  // The result lives on its own page (/result/<id>) so printing/exporting it covers just the
  // result, not the search bar and history. Only if it couldn't be saved (no id) is it shown
  // inline here instead.
  const resultId = state.status === "success" ? state.result.resultId : null;
  useEffect(() => {
    if (resultId !== null) router.push(`/result/${resultId}`);
  }, [resultId, router]);

  return (
    <div className={styles.view}>
      <div className={styles.search}>
        <ListingSearchBar
          url={listingChecker.url}
          isValid={listingChecker.isValid}
          problem={listingChecker.urlProblem}
          isSubmitting={state.status === "loading"}
          onUrlChange={listingChecker.setUrl}
          onSubmit={listingChecker.submit}
        />
      </div>

      <HistoryList state={history.state} onRetry={history.reload} />

      {state.status === "error" && (
        <section className={styles.notice}>
          <Notice tone="error">{state.message}</Notice>
        </section>
      )}
      {state.status === "loading" && (
        <section className={styles.result}>
          <Notice aria-busy="true">Fetching and pricing the listing…</Notice>
        </section>
      )}
      {state.status === "success" && state.result.resultId === null && (
        <section className={styles.result}>
          <ListingResult evaluation={state.result} />
        </section>
      )}
    </div>
  );
}
