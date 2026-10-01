import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import styles from "./Badge.module.css";

type BadgeTone = "blue" | "green" | "indigo" | "amber";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** "pill" is fully rounded and larger; "tag" is a compact rounded rectangle. */
  shape?: "tag" | "pill";
}

export function Badge({ tone = "blue", shape = "tag", className, ...props }: BadgeProps) {
  return <span className={cx(styles.badge, styles[tone], styles[shape], className)} {...props} />;
}
