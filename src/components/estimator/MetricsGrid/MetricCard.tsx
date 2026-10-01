import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card/Card";
import styles from "./MetricCard.module.css";

interface MetricCardProps {
  label: string;
  headerIcon: ReactNode;
  /** null renders an em dash. */
  value: string | number | null;
  unit: string;
  footnote: ReactNode;
}

export function MetricCard({ label, headerIcon, value, unit, footnote }: MetricCardProps) {
  return (
    <Card size="md" className={styles.card}>
      <div className={styles.header}>
        <span>{label}</span>
        {headerIcon}
      </div>
      <div className={styles.valueRow}>
        <span className={styles.value}>{value ?? "—"}</span>
        <span className={styles.unit}>{unit}</span>
      </div>
      <div className={styles.footnote}>{footnote}</div>
    </Card>
  );
}
