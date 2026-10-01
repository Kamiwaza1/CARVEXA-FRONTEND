export function formatMoney(value: number, currency = "EUR"): string {
  return new Intl.NumberFormat("en-NL", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/** "hybrid_petrol" -> "Hybrid petrol", "SUV"/"A" stay readable. */
export function humanize(value: string): string {
  const text = value.replace(/_/g, " ");
  return text.length <= 3 ? text.toUpperCase() : text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Deep link straight to a plate's record on RDW's own public lookup (ovi.rdw.nl), the
 * official Dutch vehicle registry — dashes/spaces stripped is the format it expects in
 * the query string. Verified live: this opens directly on the result, not an empty search
 * box the visitor has to fill in themselves.
 */
export function rdwLookupUrl(licensePlate: string): string {
  const plate = licensePlate.replace(/[^a-zA-Z0-9]/g, "");
  return `https://ovi.rdw.nl/?kenteken=${encodeURIComponent(plate)}`;
}
