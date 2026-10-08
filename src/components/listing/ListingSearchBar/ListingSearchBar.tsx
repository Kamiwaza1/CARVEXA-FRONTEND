import { Link2, Search } from "lucide-react";
import styles from "./ListingSearchBar.module.css";

interface ListingSearchBarProps {
  url: string;
  isValid: boolean;
  isSubmitting: boolean;
  onUrlChange: (url: string) => void;
  onSubmit: () => void;
}

export function ListingSearchBar({ url, isValid, isSubmitting, onUrlChange, onSubmit }: ListingSearchBarProps) {
  return (
    <form
      className={styles.bar}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Link2 size={18} className={styles.icon} aria-hidden="true" />
      <input
        type="url"
        name="listing-url"
        aria-label="Listing URL"
        placeholder="Paste another Marktplaats or AutoScout24 link…"
        value={url}
        onChange={(event) => onUrlChange(event.target.value)}
        onFocus={(event) => event.currentTarget.select()}
        disabled={isSubmitting}
        autoComplete="off"
        spellCheck={false}
        className={styles.input}
      />
      <button type="submit" className={styles.submit} disabled={!isValid || isSubmitting}>
        <Search size={16} aria-hidden="true" />
        {isSubmitting ? "Checking…" : "Check listing"}
      </button>
    </form>
  );
}
