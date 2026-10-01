import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./ToggleChip.module.css";

interface ToggleChipProps {
  active: boolean;
  onToggle: () => void;
  icon?: ReactNode;
  children: ReactNode;
}

export function ToggleChip({ active, onToggle, icon, children }: ToggleChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(styles.chip, active && styles.active)}
      onClick={onToggle}
    >
      {icon}
      {children}
      {active && <Check size={12} />}
    </button>
  );
}
