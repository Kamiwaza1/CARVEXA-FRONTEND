"use client";

import { ValuationHero } from "@/components/estimator/ValuationHero/ValuationHero";
import { ExportCard } from "@/components/estimator/ExportCard/ExportCard";
import { useToast } from "@/hooks/useToast";
import { Toast } from "@/components/ui/Toast/Toast";
import { formatMoney } from "@/lib/format";
import type { ListingEvaluation } from "@/types/pricing";
import { ListingImages } from "../ListingImages/ListingImages";
import { ListingSummary } from "../ListingSummary/ListingSummary";
import styles from "./ListingResult.module.css";

export function ListingResult({ evaluation }: { evaluation: ListingEvaluation }) {
  const { toastMessage, showToast } = useToast();
  const { listing, estimate, verdict, diffPct } = evaluation;

  const copySummary = async () => {
    const verdictText =
      verdict === "low_confidence"
        ? "not confident enough to judge"
        : `${verdict}${diffPct !== null ? ` (${diffPct > 0 ? "+" : ""}${(diffPct * 100).toFixed(1)}%)` : ""}`;
    const summary =
      `${listing.title} — ${listing.listedPriceEur !== null ? formatMoney(listing.listedPriceEur, estimate.currency) : "price unknown"}, ` +
      `our estimate: ${formatMoney(estimate.price, estimate.currency)} (${formatMoney(estimate.rangeLow, estimate.currency)} – ${formatMoney(estimate.rangeHigh, estimate.currency)}). ` +
      `Verdict: ${verdictText}. ${listing.url}`;
    try {
      await navigator.clipboard.writeText(summary);
      showToast("Summary copied to clipboard");
    } catch {
      showToast("Could not copy to clipboard");
    }
  };

  return (
    <div className={styles.result}>
      <div className={styles.topRow}>
        <ListingImages imageUrls={listing.imageUrls} title={listing.title} />
        <ListingSummary evaluation={evaluation} />
      </div>

      <ValuationHero estimate={estimate} isLoading={false} />

      <ExportCard disabled={false} onPrint={() => window.print()} onCopy={copySummary} />

      <Toast message={toastMessage} />
    </div>
  );
}
