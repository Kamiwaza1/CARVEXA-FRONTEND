import { SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/Card/Card";
import { formatMoney } from "@/lib/format";
import type { PriceEstimate } from "@/types/pricing";
import styles from "./EstimateDetails.module.css";

export function EstimateDetails({ estimate }: { estimate: PriceEstimate | null }) {
  const rows = [
    { label: "Model version:", value: estimate?.modelVersion },
    { label: "Lower bound:", value: estimate && formatMoney(estimate.rangeLow, estimate.currency) },
    { label: "Upper bound:", value: estimate && formatMoney(estimate.rangeHigh, estimate.currency) },
  ];

  return (
    <Card size="md" className={styles.card}>
      <div className={styles.title}>
        <SlidersHorizontal size={16} color="#2563eb" />
        Estimate Details
      </div>

      <div className={styles.list}>
        {rows.map((row) => (
          <div key={row.label} className={styles.item}>
            <span className={styles.label}>{row.label}</span>
            <span className={styles.value}>{row.value ?? "—"}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
