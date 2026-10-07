import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge/Badge";
import type { PriceEstimate } from "@/types/pricing";
import styles from "./ModelNotes.module.css";

/** Reliability notes the model returned alongside the estimate. */
export function ModelNotes({ estimate }: { estimate: PriceEstimate | null }) {
  const hasWarnings = (estimate?.warnings.length ?? 0) > 0;

  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <ShieldCheck size={18} className={styles.icon} />
        <span className={styles.title}>Model notes</span>
        {estimate && <Badge tone={hasWarnings ? "amber" : "green"}>{hasWarnings ? "Check details" : "No warnings"}</Badge>}
      </div>

      {!estimate && <p className={styles.description}>Run an estimate to see any reliability notes from the model.</p>}
      {estimate && !hasWarnings && (
        <p className={styles.description}>The model reported no reliability warnings for this vehicle.</p>
      )}
      {hasWarnings && (
        <ul className={styles.list}>
          {estimate?.warnings.map((warning) => <li key={warning}>{warning}</li>)}
        </ul>
      )}
    </div>
  );
}
