import { Link2, Search, TriangleAlert } from "lucide-react";
import { useState } from "react";
import type { UrlProblem } from "@/hooks/useListingChecker";
import styles from "./ListingSearchBar.module.css";

interface ListingSearchBarProps {
  url: string;
  isValid: boolean;
  problem: UrlProblem | null;
  isSubmitting: boolean;
  onUrlChange: (url: string) => void;
  onSubmit: () => void;
}

const PROBLEM_MESSAGES: Record<UrlProblem, string> = {
  unsupported_site:
    "That link isn't from a supported site. Paste a car listing from marktplaats.nl or autoscout24 (e.g. https://www.marktplaats.nl/v/auto-s/…).",
  not_a_url:
    "That doesn't look like a web link. Paste the full address of the listing, starting with https://",
};

export function ListingSearchBar({ url, isValid, problem, isSubmitting, onUrlChange, onSubmit }: ListingSearchBarProps) {
  // A complete link on the wrong site can be flagged straight away (it was almost certainly
  // pasted). Half-typed text is only flagged once the field loses focus, so it doesn't
  // complain while the visitor is still typing.
  const [leftField, setLeftField] = useState(false);
  const message = problem && (problem === "unsupported_site" || leftField) ? PROBLEM_MESSAGES[problem] : null;

  return (
    <>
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
        placeholder="Paste a Marktplaats or AutoScout24 link…"
        value={url}
        onChange={(event) => onUrlChange(event.target.value)}
        onFocus={(event) => event.currentTarget.select()}
        onBlur={() => setLeftField(true)}
        aria-invalid={message !== null}
        aria-describedby={message ? "listing-url-problem" : undefined}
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
    {message && (
      <p id="listing-url-problem" role="alert" className={styles.problem}>
        <TriangleAlert size={16} aria-hidden="true" />
        {message}
      </p>
    )}
    </>
  );
}
