import { ArrowUpRight, Link2, PencilLine } from "lucide-react";
import Link from "next/link";
import styles from "./ModeSelector.module.css";

const BADGE_TEXT = "FAIR PRICE CHECK · USED CARS · NETHERLANDS · ";

export function ModeSelector() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.headline}>
        What is
        <br />
        this car
        <br />
        worth?
      </h1>

      <aside className={styles.plateCard} aria-hidden="true">
        <span className={styles.stars}>
          <span>★</span>
          <span>★</span>
        </span>
        <span className={styles.plate}>
          <span className={styles.strip}>NL</span>
          <span className={styles.plateText}>GGZ-52-H</span>
        </span>
        <span className={styles.plateNote}>Prices checked against the Dutch market</span>
      </aside>

      <Link href="/fill" className={styles.badge} aria-label="Start an estimate">
        <svg viewBox="0 0 200 200" className={styles.badgeRing} aria-hidden="true">
          <defs>
            <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text className={styles.badgeText}>
            <textPath href="#badge-circle" textLength="486" lengthAdjust="spacing">{BADGE_TEXT}</textPath>
          </text>
        </svg>
        <span className={styles.badgeCore}>Start</span>
      </Link>

      <Link href="/fill" className={styles.manual}>
        <PencilLine size={28} aria-hidden="true" />
        <span className={styles.manualTitle}>Enter the details</span>
        <span className={styles.manualCaption}>Pick the brand, year and mileage to see what the car is worth.</span>
        <span className={styles.pill}>
          Start estimate <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </Link>

      <Link href="/link" className={styles.listing}>
        <span className={styles.listingTab}>
          <Link2 size={14} aria-hidden="true" /> Listing check
        </span>
        <span className={styles.listingTitle}>Check a listing</span>
        <span className={styles.listingCaption}>
          Paste a Marktplaats or AutoScout24 link and see if the asking price is fair.
        </span>
        <span className={styles.pillOutline}>
          Paste a link <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
