import { BarChart3 } from "lucide-react";
import { formatMoney } from "@/lib/format";
import type { PriceEstimate } from "@/types/pricing";
import styles from "./PriceRangeGauge.module.css";

const SEGMENT_COUNT = 5;

/** Shows where the point estimate sits inside the model's low–high range. */
export function PriceRangeGauge({ estimate }: { estimate: PriceEstimate | null }) {
  const span = estimate ? estimate.rangeHigh - estimate.rangeLow : 0;
  const position = estimate && span > 0 ? ((estimate.price - estimate.rangeLow) / span) * 100 : 50;
  const money = (value: number) => (estimate ? formatMoney(value, estimate.currency) : "—");

  return (
    <div className={styles.gauge}>
      <div className={styles.header}>
        <div className={styles.title}>
          <BarChart3 size={16} color="#2563eb" />
          Estimated Price Range
        </div>
      </div>

      <div className={styles.trackContainer}>
        {estimate && (
          <div className={styles.cursor} style={{ left: `${Math.min(Math.max(position, 0), 100)}%` }}>
            <div className={styles.cursorTag}>• ESTIMATE</div>
            <div className={styles.cursorArrow} />
          </div>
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
