import type { ElementType, HTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import styles from "./Card.module.css";

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: "md" | "lg";
}

export function Card({ as: Tag = "div", size = "lg", className, ...props }: CardProps) {
  return <Tag className={cx(styles.card, styles[size], className)} {...props} />;
}
