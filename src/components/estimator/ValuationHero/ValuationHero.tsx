import { Badge } from "@/components/ui/Badge/Badge";
import { Card } from "@/components/ui/Card/Card";
import { formatMoney } from "@/lib/format";
import type { PriceEstimate } from "@/types/pricing";
import { ModelNotes } from "../ModelNotes/ModelNotes";
import { PriceRangeGauge } from "../PriceRangeGauge/PriceRangeGauge";
import styles from "./ValuationHero.module.css";

interface ValuationHeroProps {
  estimate: PriceEstimate | null;
  isLoading: boolean;
}

export function ValuationHero({ estimate, isLoading }: ValuationHeroProps) {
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
          {estimate && (
            <Badge tone="indigo" shape="pill">
              Model {estimate.modelVersion}
            </Badge>
          )}
          <div className={styles.range}>
            Range: {estimate ? `${formatMoney(estimate.rangeLow, estimate.currency)} — ${formatMoney(estimate.rangeHigh, estimate.currency)}` : "—"}
          </div>
        </div>
      </div>

      <PriceRangeGauge estimate={estimate} />
      <ModelNotes estimate={estimate} />
    </Card>
  );
}
