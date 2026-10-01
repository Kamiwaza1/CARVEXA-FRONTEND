import type { PriceEstimate } from "@/types/pricing";

/** Shared by /pricing/estimate and /listing/evaluate (its "estimate" field is the same shape). */
export interface PriceEstimateDto {
  estimated_price_eur: number;
  range_low_eur: number;
  range_high_eur: number;
  currency: string;
  warnings: string[];
  model_version: string;
  confidence_spread_pct: number | null;
}

export function mapPriceEstimate(dto: PriceEstimateDto): PriceEstimate {
  return {
    price: dto.estimated_price_eur,
    rangeLow: dto.range_low_eur,
    rangeHigh: dto.range_high_eur,
    currency: dto.currency,
    warnings: dto.warnings,
    modelVersion: dto.model_version,
    confidenceSpreadPct: dto.confidence_spread_pct,
  };
}
