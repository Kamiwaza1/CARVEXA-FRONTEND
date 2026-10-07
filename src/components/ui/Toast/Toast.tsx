import { Check } from "lucide-react";
import styles from "./Toast.module.css";

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div className={styles.toast} role="status">
      <Check size={16} color="#6fd49a" />
      <span>{message}</span>
    </div>
  );
}
