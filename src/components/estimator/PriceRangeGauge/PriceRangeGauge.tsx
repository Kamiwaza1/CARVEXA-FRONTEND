import { BarChart3 } from "lucide-react";
import { formatMoney } from "@/lib/format";
import type { PriceEstimate } from "@/types/pricing";
import styles from "./PriceRangeGauge.module.css";

const SEGMENT_COUNT = 5;

interface PriceRangeGaugeProps {
  estimate: PriceEstimate | null;
  /** Marketplace price to compare against the range. When set, it becomes the marker and the estimate a tick. */
  comparePrice?: number | null;
  compareLabel?: string;
}

/** Shows where a price (the estimate, or a listing's asking price) sits inside the low–high range. */
export function PriceRangeGauge({ estimate, comparePrice = null, compareLabel = "Asking" }: PriceRangeGaugeProps) {
  const span = estimate ? estimate.rangeHigh - estimate.rangeLow : 0;
  const positionOf = (value: number) => (estimate && span > 0 ? ((value - estimate.rangeLow) / span) * 100 : 50);
  const clamp = (value: number) => Math.min(Math.max(value, 0), 100);
  const comparing = estimate !== null && comparePrice !== null;
  const markerPosition = estimate ? clamp(positionOf(comparing ? comparePrice : estimate.price)) : 50;
  const money = (value: number) => (estimate ? formatMoney(value, estimate.currency) : "—");

  return (
    <div className={styles.gauge}>
      <div className={styles.header}>
        <div className={styles.title}>
          <BarChart3 size={16} color="#111111" />
          Estimated Price Range
        </div>
      </div>

      <div className={styles.trackContainer}>
        {estimate && (
          <div className={styles.cursor} style={{ left: `${markerPosition}%` }}>
            <div className={styles.cursorTag}>
              {comparing ? `${compareLabel} ${money(comparePrice)}` : "• ESTIMATE"}
            </div>
            <div className={styles.cursorArrow} />
          </div>
        )}
        {comparing && estimate && (
          <div
            className={styles.estimateTick}
            style={{ left: `${clamp(positionOf(estimate.price))}%` }}
            aria-hidden="true"
          />
        )}

        <div className={styles.bar}>
          {Array.from({ length: SEGMENT_COUNT }, (_, index) => (
            <div key={index} className={styles.segment} data-active={estimate !== null} />
          ))}
        </div>
      </div>

      <div className={styles.labels}>
        <span>{estimate ? money(estimate.rangeLow) : "—"}</span>
        <span className={styles.labelCenter}>Estimate ({estimate ? money(estimate.price) : "—"})</span>
        <span>{estimate ? money(estimate.rangeHigh) : "—"}</span>
      </div>
    </div>
  );
}
