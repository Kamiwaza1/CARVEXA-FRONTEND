export interface BrandModels {
  brand: string;
  models: string[];
}

/** What the estimator accepts, as reported by GET /catalog. */
export interface Catalog {
  brands: BrandModels[];
  years: number[];
  fuels: string[];
  transmissions: string[];
  bodies: string[];
}

export interface CarSpec {
  brand: string;
  model: string;
  year: number;
  mileageKm: number;
  fuel: string;
  transmission: string;
  body: string;
}

/** An attribute of the car that raised the estimate, and by how much. */
export interface PriceDriver {
  /** brand_model, year, mileage_km, fuel, transmission, body, num_options, power or doors */
  attribute: string;
  /** The car's value for it, as the API formatted it (e.g. "60,000 km", "petrol"). */
  value: string;
  /** EUR it adds to the estimate (always positive). */
  impactEur: number;
}

export interface PriceEstimate {
  price: number;
  rangeLow: number;
  rangeHigh: number;
  currency: string;
  warnings: string[];
  modelVersion: string;
  /** (rangeHigh - rangeLow) / price, from how much the model's own trees disagree with
   * each other. Higher = less reliable. Null if the deployed model doesn't expose this. */
  confidenceSpreadPct: number | null;
  /** Attributes that pushed the price up, largest first. Empty when none did or when the
   * deployed model can't explain itself. */
  drivers: PriceDriver[];
}

export type ListingSource = "marktplaats" | "autoscout24";

export type ListingVerdict = "underpriced" | "fair" | "overpriced" | "low_confidence";

export interface ScrapedListing {
  source: ListingSource;
  url: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  mileageKm: number;
  fuel: string;
  transmission: string;
  body: string;
  powerKw: number | null;
  doors: number | null;
  listedPriceEur: number | null;
  imageUrls: string[];
  /** True if listedPriceEur is a Marktplaats auction starting bid, not an asking price. */
  isAuctionBid: boolean | null;
  licensePlate: string | null;
}

export interface ListingEvaluation {
  /** Id of the saved result, i.e. the page lives at /result/<id>. Null if it couldn't be saved. */
  resultId: string | null;
  listing: ScrapedListing;
  estimate: PriceEstimate;
  verdict: ListingVerdict;
  /** (listedPriceEur - estimate.price) / estimate.price. Null when verdict is "low_confidence". */
  diffPct: number | null;
}

/** The listing-check part of a history entry; null on `HistoryEntry.listing` for a manual estimate. */
export interface HistoryListingCheck {
  url: string;
  source: string | null;
  title: string | null;
  listedPriceEur: number | null;
  verdict: string | null;
  diffPct: number | null;
}

/** A past estimate or listing check, as reported by GET /history. */
export interface HistoryEntry {
  id: number;
  createdAt: string;
  brand: string;
  model: string;
  year: number;
  mileageKm: number;
  fuel: string;
  transmission: string;
  body: string;
  powerKw: number | null;
  doors: number | null;
  estimate: PriceEstimate;
  listing: HistoryListingCheck | null;
  /** Id of the saved result (reopen at /result/<resultId>); null if none was saved. */
  resultId: string | null;
}
