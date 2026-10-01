import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import styles from "./Notice.module.css";

interface NoticeProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "info" | "warning" | "error";
}

/** Inline message box for errors, warnings and empty states. */
export function Notice({ tone = "info", className, ...props }: NoticeProps) {
  return (
    <div
      role={tone === "error" ? "alert" : undefined}
      className={cx(styles.notice, styles[tone], className)}
      {...props}
    />
  );
}
