"use client";

import { ListingResult } from "@/components/listing/ListingResult/ListingResult";
import { ListingUrlPanel } from "@/components/listing/ListingUrlPanel/ListingUrlPanel";
import { Notice } from "@/components/ui/Notice/Notice";
import { useListingChecker } from "@/hooks/useListingChecker";
import styles from "./ListingCheckView.module.css";

export function ListingCheckView() {
  const listingChecker = useListingChecker();

  return (
    <div className={styles.grid}>
      <ListingUrlPanel
        url={listingChecker.url}
        isValid={listingChecker.isValid}
        isSubmitting={listingChecker.state.status === "loading"}
        onUrlChange={listingChecker.setUrl}
        onReset={listingChecker.reset}
        onSubmit={listingChecker.submit}
      />

      <section className={styles.analytics}>
        {listingChecker.state.status === "error" && <Notice tone="error">{listingChecker.state.message}</Notice>}
        {listingChecker.state.status === "loading" && <Notice aria-busy="true">Fetching and pricing the listing…</Notice>}
        {listingChecker.state.status === "idle" && (
          <Notice>Paste a Marktplaats or AutoScout24 listing URL to check its price.</Notice>
        )}
        {listingChecker.state.status === "success" && <ListingResult evaluation={listingChecker.state.result} />}
      </section>
    </div>
  );
}
