import { ExternalLink, SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/Card/Card";
import { formatMoney, rdwLookupUrl } from "@/lib/format";
import type { PriceEstimate } from "@/types/pricing";
import styles from "./EstimateDetails.module.css";

/** Dutch plates are 6 letters/digits (dashes optional), e.g. GGZ-52-H. */
const isPlausiblePlate = (plate: string) => /^[A-Z0-9]{6}$/i.test(plate.replace(/[\s-]/g, ""));

export function EstimateDetails({
  estimate,
  licensePlate = "",
}: {
  estimate: PriceEstimate | null;
  licensePlate?: string;
}) {
  const rows = [
    { label: "Model version:", value: estimate?.modelVersion },
    { label: "Lower bound:", value: estimate && formatMoney(estimate.rangeLow, estimate.currency) },
    { label: "Upper bound:", value: estimate && formatMoney(estimate.rangeHigh, estimate.currency) },
  ];

  return (
    <Card size="md" className={styles.card}>
      <div className={styles.title}>
        <SlidersHorizontal size={16} color="#111111" />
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

      {isPlausiblePlate(licensePlate) ? (
        <a
          href={rdwLookupUrl(licensePlate)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.rdwLink}
        >
          View {licensePlate} on RDW
          <ExternalLink size={12} />
        </a>
      ) : (
        <span className={styles.rdwHint}>Enter a license plate to open the car on RDW.</span>
      )}
    </Card>
  );
}
