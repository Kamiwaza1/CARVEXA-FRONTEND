import type { LucideIcon } from "lucide-react";
import { FieldLabel } from "../FieldLabel/FieldLabel";
import { IconField } from "../IconField/IconField";
import styles from "./SelectField.module.css";

interface SelectFieldProps<T extends string | number> {
  id: string;
  label: string;
  icon: LucideIcon;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: string) => void;
  disabled?: boolean;
}

/** Labelled select with a leading icon. */
export function SelectField<T extends string | number>({
  id,
  label,
  icon,
  value,
  options,
  onChange,
  disabled,
}: SelectFieldProps<T>) {
  return (
    <div className={styles.field}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <IconField icon={icon}>
        <select id={id} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </IconField>
    </div>
  );
}
