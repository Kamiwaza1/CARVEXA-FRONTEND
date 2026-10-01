import {
  Calendar,
  CarFront,
  DoorOpen,
  ExternalLink,
  Fuel,
  Gauge,
  Gavel,
  IdCard,
  Landmark,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge/Badge";
import { Card } from "@/components/ui/Card/Card";
import { formatMoney, humanize, rdwLookupUrl } from "@/lib/format";
import type { ListingEvaluation } from "@/types/pricing";
import styles from "./ListingSummary.module.css";

const SOURCE_LABEL: Record<string, string> = {
  marktplaats: "Marktplaats",
  autoscout24: "AutoScout24",
};

const VERDICT: Record<
  string,
  { label: string; tone: "green" | "amber" | "blue" | "indigo" }
> = {
  underpriced: { label: "Underpriced", tone: "green" },
  overpriced: { label: "Overpriced", tone: "amber" },
  fair: { label: "Fair price", tone: "blue" },
  low_confidence: { label: "Not confident enough to judge", tone: "indigo" },
};

function formatDiff(diffPct: number): string {
  const pct = (diffPct * 100).toFixed(1);
  return diffPct > 0 ? `+${pct}%` : `${pct}%`;
}

export function ListingSummary({ evaluation }: { evaluation: ListingEvaluation }) {
  const { listing, verdict, diffPct } = evaluation;
  const verdictInfo = VERDICT[verdict] ?? VERDICT.low_confidence;

  const specs: Array<{ icon: typeof Calendar; label: string; value: string }> = [
    { icon: Calendar, label: "Year", value: String(listing.year) },
    { icon: Gauge, label: "Mileage", value: `${listing.mileageKm.toLocaleString()} km` },
    { icon: Fuel, label: "Fuel", value: humanize(listing.fuel) },
    { icon: CarFront, label: "Transmission", value: humanize(listing.transmission) },
    { icon: CarFront, label: "Body", value: humanize(listing.body) },
  ];
  if (listing.powerKw !== null) specs.push({ icon: Zap, label: "Power", value: `${Math.round(listing.powerKw)} kW` });
  if (listing.doors !== null) specs.push({ icon: DoorOpen, label: "Doors", value: String(listing.doors) });

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div>
          <div className={styles.sourceRow}>
            <Badge tone="indigo" shape="tag">
              {SOURCE_LABEL[listing.source] ?? listing.source}
            </Badge>
            {listing.isAuctionBid && (
              <Badge tone="amber" shape="tag">
                <Gavel size={11} />
                Auction bid, not an asking price
              </Badge>
            )}
          </div>
          <h2 className={styles.title}>{listing.title || `${listing.brand} ${listing.model}`}</h2>
        </div>
        <a href={listing.url} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
          View original
          <ExternalLink size={13} />
        </a>
      </div>

      <div className={styles.priceRow}>
        <div>
          <div className={styles.priceLabel}>
            {listing.isAuctionBid ? "Starting bid" : "Asking price"}
          </div>
          <div className={styles.price}>
            {listing.listedPriceEur !== null ? formatMoney(listing.listedPriceEur, evaluation.estimate.currency) : "—"}
          </div>
        </div>
        <div className={styles.verdictGroup}>
          <Badge tone={verdictInfo.tone} shape="pill">
            {verdictInfo.label}
          </Badge>
          {diffPct !== null && <span className={styles.diff}>{formatDiff(diffPct)} vs. our estimate</span>}
        </div>
      </div>

      <div className={styles.specGrid}>
        {specs.map((spec) => (
          <div key={spec.label} className={styles.specItem}>
            <spec.icon size={14} color="#64748b" />
            <span className={styles.specLabel}>{spec.label}</span>
            <span className={styles.specValue}>{spec.value}</span>
          </div>
        ))}
      </div>

      {listing.licensePlate && (
        <a
          href={rdwLookupUrl(listing.licensePlate)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.plateButton}
          title="Opens this plate's official record on RDW's public vehicle registry"
        >
          <span className={styles.plate}>
            <IdCard size={13} />
            {listing.licensePlate}
          </span>
          <span className={styles.rdwCheck}>
            <Landmark size={13} />
            Check on RDW
            <ExternalLink size={11} />
          </span>
        </a>
      )}
    </Card>
  );
}
