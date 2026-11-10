import type { HistoryEntry } from "@/types/pricing";
import { apiFetch } from "./client";

interface HistoryEntryDto {
  id: number;
  created_at: string;
  brand: string;
  model: string;
  year: number;
  mileage_km: number;
  fuel: string;
  transmission: string;
  body: string;
  power_kw: number | null;
  doors: number | null;
  estimated_price_eur: number;
  range_low_eur: number;
  range_high_eur: number;
  currency: string;
  warnings: string[];
  model_version: string;
  kind: string;
  listing_url: string | null;
  listing_source: string | null;
  listing_title: string | null;
  listed_price_eur: number | null;
  verdict: string | null;
  diff_pct: number | null;
  result_id: string | null;
}

interface HistoryListDto {
  items: HistoryEntryDto[];
  count: number;
}

export async function fetchHistory(limit = 50, signal?: AbortSignal): Promise<HistoryEntry[]> {
  const dto = await apiFetch<HistoryListDto>(`/history?limit=${limit}`, { method: "GET", signal });

  return dto.items.map((item) => ({
    id: item.id,
    createdAt: item.created_at,
    brand: item.brand,
    model: item.model,
    year: item.year,
    mileageKm: item.mileage_km,
    fuel: item.fuel,
    transmission: item.transmission,
    body: item.body,
    powerKw: item.power_kw,
    doors: item.doors,
    estimate: {
      price: item.estimated_price_eur,
      rangeLow: item.range_low_eur,
      rangeHigh: item.range_high_eur,
      currency: item.currency,
      warnings: item.warnings,
      modelVersion: item.model_version,
      // not persisted to history yet (the history table predates the confidence-signal work)
      confidenceSpreadPct: null,
      drivers: [],
    },
    resultId: item.result_id,
    listing:
      item.kind === "listing" && item.listing_url
        ? {
            url: item.listing_url,
            source: item.listing_source,
            title: item.listing_title,
            listedPriceEur: item.listed_price_eur,
            verdict: item.verdict,
            diffPct: item.diff_pct,
          }
        : null,
  }));
}
