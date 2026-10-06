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
  listing: ScrapedListing;
  estimate: PriceEstimate;
  verdict: ListingVerdict;
  /** (listedPriceEur - estimate.price) / estimate.price. Null when verdict is "low_confidence". */
  diffPct: number | null;
}

/** A past manual estimate, as reported by GET /history. Listing checks are never logged
 * here — only POST /pricing/estimate records history. */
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
}
