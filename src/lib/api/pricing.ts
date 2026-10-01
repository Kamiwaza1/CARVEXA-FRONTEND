import type { CarSpec, PriceEstimate } from "@/types/pricing";
import { apiFetch } from "./client";
import { mapPriceEstimate, type PriceEstimateDto } from "./priceEstimateDto";

export async function estimatePrice(spec: CarSpec, signal?: AbortSignal): Promise<PriceEstimate> {
  const dto = await apiFetch<PriceEstimateDto>("/pricing/estimate", {
    method: "POST",
    signal,
    body: JSON.stringify({
      brand: spec.brand,
      model: spec.model,
      year: spec.year,
      mileage_km: spec.mileageKm,
      fuel: spec.fuel,
      transmission: spec.transmission,
      body: spec.body,
    }),
  });

  return mapPriceEstimate(dto);
}
