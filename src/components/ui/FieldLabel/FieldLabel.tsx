import type { LabelHTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import styles from "./FieldLabel.module.css";

/** Small uppercase label used for form sections and card eyebrows. */
export function FieldLabel({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cx(styles.label, className)} {...props} />;
}
