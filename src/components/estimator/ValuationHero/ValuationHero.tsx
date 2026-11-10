import { Card } from "@/components/ui/Card/Card";
import { formatMoney } from "@/lib/format";
import type { PriceEstimate } from "@/types/pricing";
import { ModelNotes } from "../ModelNotes/ModelNotes";
import { PriceDrivers } from "../PriceDrivers/PriceDrivers";
import { PriceRangeGauge } from "../PriceRangeGauge/PriceRangeGauge";
import styles from "./ValuationHero.module.css";

interface ValuationHeroProps {
  estimate: PriceEstimate | null;
  isLoading: boolean;
  /** Listing asking price to mark on the range gauge. */
  comparePrice?: number | null;
  compareLabel?: string;
}

export function ValuationHero({ estimate, isLoading, comparePrice, compareLabel }: ValuationHeroProps) {
  return (
    <Card className={styles.hero}>
      <div className={styles.summary}>
        <div>
          <div className={styles.eyebrow}>Estimated asking price</div>
          <div className={styles.priceGroup}>
            <span className={styles.price}>
              {estimate ? formatMoney(estimate.price, estimate.currency) : isLoading ? "…" : "—"}
            </span>
            <span className={styles.priceSub}>{estimate ? `${estimate.currency} point estimate` : "Enter the car's details to see a price"}</span>
          </div>
        </div>

        <div className={styles.meta}>
          <div className={styles.range}>
            Range: {estimate ? `${formatMoney(estimate.rangeLow, estimate.currency)} — ${formatMoney(estimate.rangeHigh, estimate.currency)}` : "—"}
          </div>
        </div>
      </div>

      <PriceRangeGauge estimate={estimate} comparePrice={comparePrice} compareLabel={compareLabel} />
      <PriceDrivers estimate={estimate} />
      <ModelNotes estimate={estimate} />
    </Card>
  );
}
