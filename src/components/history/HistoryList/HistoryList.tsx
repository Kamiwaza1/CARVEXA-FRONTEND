"use client";

import { Clock, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { Notice } from "@/components/ui/Notice/Notice";
import type { HistoryState } from "@/hooks/useHistory";
import { formatMoney, humanize } from "@/lib/format";
import styles from "./HistoryList.module.css";

function formatWhen(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

interface HistoryListProps {
  state: HistoryState;
  onRetry: () => void;
}

export function HistoryList({ state, onRetry }: HistoryListProps) {
  return (
    <section className={styles.panel} aria-labelledby="history-title">
      <div className={styles.header}>
        <Clock size={18} color="#111111" />
        <h2 id="history-title" className={styles.title}>History</h2>
      </div>
      <p className={styles.subtitle}>Listings you&apos;ve checked before.</p>

      {state.status === "loading" && <Notice aria-busy="true">Loading history…</Notice>}

      {state.status === "error" && (
        <Notice tone="error" className={styles.errorNotice}>
          <span>{state.message}</span>
          <Button variant="secondary" onClick={onRetry}>
            <RotateCcw size={14} />
            Try again
          </Button>
        </Notice>
      )}

      {state.status === "success" && state.entries.length === 0 && (
        <Notice>Nothing here yet. Check a listing and it&apos;ll show up here.</Notice>
      )}

      {state.status === "success" && state.entries.length > 0 && (
        <ul className={styles.list}>
          {state.entries.map((entry) => (
            <li key={entry.id} className={styles.row}>
              <div className={styles.rowMain}>
                <div className={styles.rowTitle}>
                  {entry.listing && entry.resultId ? (
                    <Link href={`/result/${entry.resultId}`} className={styles.rowLink}>
                      {entry.listing.title ?? `${entry.brand} ${entry.model}`}
                    </Link>
                  ) : (
                    (entry.listing?.title ?? `${entry.brand} ${entry.model}`)
                  )}
                  <span className={styles.rowYear}>{entry.year}</span>
                </div>
                <div className={styles.rowMeta}>
                  {entry.mileageKm.toLocaleString()} km &middot; {humanize(entry.fuel)} &middot;{" "}
                  {humanize(entry.transmission)}
                </div>
                <div className={styles.rowWhen}>
                  {formatWhen(entry.createdAt)}
                  {entry.listing && (
                    <>
                      {" "}&middot;{" "}
                      <a href={entry.listing.url} target="_blank" rel="noreferrer">
                        {entry.listing.source ?? "View listing"}
                      </a>
                    </>
                  )}
                </div>
              </div>
              <div className={styles.rowPrice}>
                <span className={styles.price}>{formatMoney(entry.estimate.price, entry.estimate.currency)}</span>
                {entry.listing?.listedPriceEur != null && (
                  <span className={styles.rowMeta}>
                    asking {formatMoney(entry.listing.listedPriceEur, entry.estimate.currency)}
                  </span>
                )}
                {entry.estimate.warnings.length > 0 && (
                  <Badge tone="amber" shape="tag">
                    {entry.estimate.warnings.length} warning{entry.estimate.warnings.length > 1 ? "s" : ""}
                  </Badge>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
