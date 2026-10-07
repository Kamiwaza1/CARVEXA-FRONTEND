import { Copy, FileCheck2, Printer } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import styles from "./ExportCard.module.css";

interface ExportCardProps {
  disabled: boolean;
  onPrint: () => void;
  onCopy: () => void;
}

export function ExportCard({ disabled, onPrint, onCopy }: ExportCardProps) {
  return (
    <Card size="md" className={styles.card}>
      <div className={styles.title}>
        <FileCheck2 size={16} color="#111111" />
        Export Estimate
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={onPrint} disabled={disabled}>
          <Printer size={14} />
          Print / Save PDF
        </Button>
        <Button variant="secondary" onClick={onCopy} disabled={disabled}>
          <Copy size={14} />
          Copy Summary
        </Button>
      </div>
    </Card>
  );
}
