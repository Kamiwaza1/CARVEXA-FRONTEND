import { Calendar, Gauge, TrendingUp } from "lucide-react";
import type { PriceEstimate } from "@/types/pricing";
import { MetricCard } from "./MetricCard";
import styles from "./MetricsGrid.module.css";

interface MetricsGridProps {
  year: number | "";
  mileageKm: number | null;
  estimate: PriceEstimate | null;
}

export function MetricsGrid({ year, mileageKm, estimate }: MetricsGridProps) {
  const age = year === "" ? null : Math.max(new Date().getFullYear() - year, 0);
  const kmPerYear =
    age === null || mileageKm === null ? null : Math.round(mileageKm / Math.max(age, 1)).toLocaleString();
  const spreadPct =
    estimate && estimate.price > 0
      ? `±${(((estimate.rangeHigh - estimate.rangeLow) / 2 / estimate.price) * 100).toFixed(0)}%`
      : null;

  return (
    <div className={styles.grid}>
      <MetricCard
        label="Vehicle Age"
        headerIcon={<Calendar size={15} color="#475569" />}
        value={age}
        unit="years"
        footnote={year === "" ? "—" : `Model year ${year}`}
      />
      <MetricCard
        label="Mileage / Year"
        headerIcon={<Gauge size={15} color="#475569" />}
        value={kmPerYear}
        unit="km / yr"
        footnote={mileageKm === null ? "Enter an odometer reading" : `${mileageKm.toLocaleString()} km total`}
      />
      <MetricCard
        label="Range Spread"
        headerIcon={<TrendingUp size={15} color="#475569" />}
        value={spreadPct}
        unit="of estimate"
        footnote={estimate ? "Band around the point estimate" : "Run an estimate"}
      />
    </div>
  );
}
