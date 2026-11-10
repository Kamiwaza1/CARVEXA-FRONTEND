import { TrendingUp } from "lucide-react";
import { humanize } from "@/lib/format";
import type { PriceEstimate } from "@/types/pricing";
import styles from "./PriceDrivers.module.css";

const LABELS: Record<string, string> = {
  brand_model: "Make & model",
  year: "Year",
  mileage_km: "Mileage",
  fuel: "Fuel",
  transmission: "Transmission",
  body: "Body type",
  num_options: "Options",
  power: "Power",
  doors: "Doors",
};

const VALUE_IS_WORD = new Set(["fuel", "transmission", "body"]);

/** The attributes of the car that pushed the estimate up, largest effect first. */
export function PriceDrivers({ estimate }: { estimate: PriceEstimate | null }) {
  // nothing to show before an estimate exists, when nothing raised the price, or when the
  // model couldn't explain itself
  if (!estimate || estimate.drivers.length === 0) return null;

  const { drivers } = estimate;

  return (
    <section className={styles.box} aria-labelledby="price-drivers-title">
      <div className={styles.header}>
        <TrendingUp size={18} className={styles.icon} />
        <h3 id="price-drivers-title" className={styles.title}>What raises this price</h3>
      </div>
      <p className={styles.description}>
        These details of the car push the estimate up, the strongest first.
      </p>

      <ul className={styles.list}>
        {drivers.map((driver) => (
          <li key={driver.attribute} className={styles.row}>
            <span className={styles.name}>{LABELS[driver.attribute] ?? humanize(driver.attribute)}</span>
            <span className={styles.value}>
              {VALUE_IS_WORD.has(driver.attribute) ? humanize(driver.value) : driver.value}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
