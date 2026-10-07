"use client";

import { Clock, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { Modal } from "@/components/ui/Modal/Modal";
import { Notice } from "@/components/ui/Notice/Notice";
import type { HistoryState } from "@/hooks/useHistory";
import { formatMoney, humanize } from "@/lib/format";
import styles from "./HistoryModal.module.css";

function formatWhen(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

interface HistoryModalProps {
  open: boolean;
  state: HistoryState;
  onClose: () => void;
  onRetry: () => void;
}

export function HistoryModal({ open, state, onClose, onRetry }: HistoryModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className={styles.header}>
        <Clock size={18} color="#111111" />
        <h2 className={styles.title}>Past Estimates</h2>
      </div>
      <p className={styles.subtitle}>
        Manual estimates you&apos;ve run before. Listing checks aren&apos;t saved here.
      </p>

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
        <Notice>No estimates yet. Run one from Manual Entry and it&apos;ll show up here.</Notice>
      )}

      {state.status === "success" && state.entries.length > 0 && (
        <ul className={styles.list}>
          {state.entries.map((entry) => (
            <li key={entry.id} className={styles.row}>
              <div className={styles.rowMain}>
                <div className={styles.rowTitle}>
                  {entry.brand} {entry.model}
                  <span className={styles.rowYear}>{entry.year}</span>
                </div>
                <div className={styles.rowMeta}>
                  {entry.mileageKm.toLocaleString()} km &middot; {humanize(entry.fuel)} &middot;{" "}
                  {humanize(entry.transmission)}
                </div>
                <div className={styles.rowWhen}>{formatWhen(entry.createdAt)}</div>
              </div>
              <div className={styles.rowPrice}>
                <span className={styles.price}>{formatMoney(entry.estimate.price, entry.estimate.currency)}</span>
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
    </Modal>
  );
}
