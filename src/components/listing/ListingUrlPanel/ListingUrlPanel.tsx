import { Link2, RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { FieldLabel } from "@/components/ui/FieldLabel/FieldLabel";
import { IconField } from "@/components/ui/IconField/IconField";
import styles from "./ListingUrlPanel.module.css";

interface ListingUrlPanelProps {
  url: string;
  isValid: boolean;
  isSubmitting: boolean;
  onUrlChange: (url: string) => void;
  onReset: () => void;
  onSubmit: () => void;
}

const EXAMPLES = [
  { label: "Marktplaats", host: "marktplaats.nl" },
  { label: "AutoScout24", host: "autoscout24.nl" },
];

export function ListingUrlPanel({ url, isValid, isSubmitting, onUrlChange, onReset, onSubmit }: ListingUrlPanelProps) {
  return (
    <Card as="aside" className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <Link2 size={18} color="#2563eb" />
          Check a Listing
        </h2>
        <Button variant="ghost" onClick={onReset} title="Clear">
          <RotateCcw size={14} />
          Reset
        </Button>
      </div>

      <p className={styles.description}>
        Paste a car listing URL. We&apos;ll read its details, price it with the same model as
        the manual estimator, and tell you if the asking price looks high, low, or fair.
      </p>

      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <div className={styles.field}>
          <FieldLabel htmlFor="listing-url">Listing URL</FieldLabel>
          <IconField icon={Link2}>
            <input
              id="listing-url"
              type="url"
              placeholder="https://www.marktplaats.nl/v/auto-s/..."
              value={url}
              onChange={(e) => onUrlChange(e.target.value)}
              disabled={isSubmitting}
              autoComplete="off"
            />
          </IconField>
        </div>

        <Button type="submit" fullWidth className={styles.submit} disabled={!isValid || isSubmitting}>
          <Search size={18} />
          {isSubmitting ? "Checking..." : "Check Listing"}
        </Button>
      </form>

      <div className={styles.examples}>
        <span>Supported sites:</span>
        {EXAMPLES.map((e) => (
          <span key={e.host} className={styles.exampleChip}>
            {e.label}
          </span>
        ))}
      </div>
    </Card>
  );
}
