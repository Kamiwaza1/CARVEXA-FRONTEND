"use client";

import { ListingResult } from "@/components/listing/ListingResult/ListingResult";
import { ListingSearchBar } from "@/components/listing/ListingSearchBar/ListingSearchBar";
import { ListingUrlPanel } from "@/components/listing/ListingUrlPanel/ListingUrlPanel";
import { Notice } from "@/components/ui/Notice/Notice";
import { useListingChecker } from "@/hooks/useListingChecker";
import styles from "./ListingCheckView.module.css";

export function ListingCheckView() {
  const listingChecker = useListingChecker();
  const { state } = listingChecker;
  // Once a link is submitted the big box hides and a compact search bar stays docked at the bottom.
  const docked = state.status === "loading" || state.status === "success";

  return (
    <div className={styles.view}>
      <div className={styles.panelWrap} data-collapsed={docked}>
        <div className={styles.panelInner} inert={docked}>
          <div className={styles.panelStack}>
            <ListingUrlPanel
              url={listingChecker.url}
              isValid={listingChecker.isValid}
              isSubmitting={state.status === "loading"}
              onUrlChange={listingChecker.setUrl}
              onReset={listingChecker.reset}
              onSubmit={listingChecker.submit}
            />
            {state.status === "error" && <Notice tone="error">{state.message}</Notice>}
          </div>
        </div>
      </div>

      {state.status === "loading" && (
        <section className={styles.result}>
          <Notice aria-busy="true">Fetching and pricing the listing…</Notice>
        </section>
      )}
      {state.status === "success" && (
        <section className={styles.result}>
          <ListingResult evaluation={state.result} />
        </section>
      )}

      {docked && (
        <div className={styles.dock}>
          <ListingSearchBar
            url={listingChecker.url}
            isValid={listingChecker.isValid}
            isSubmitting={state.status === "loading"}
            onUrlChange={listingChecker.setUrl}
            onSubmit={listingChecker.submit}
          />
        </div>
      )}
    </div>
  );
}
