import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./IconField.module.css";

interface IconFieldProps {
  icon: LucideIcon;
  /** An <input> or <select>; it is styled by IconField. */
  children: ReactNode;
}

/** Wraps an input/select with a leading icon. Children get the shared control styling. */
export function IconField({ icon: Icon, children }: IconFieldProps) {
  return (
    <div className={styles.group}>
      <Icon className={styles.icon} size={16} />
      {children}
    </div>
  );
}
