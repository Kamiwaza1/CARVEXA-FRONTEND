import type { Catalog } from "@/types/pricing";
import { apiFetch } from "./client";

interface CatalogDto {
  brands: Array<{ brand: string; models: string[] }>;
  years: number[];
  fuels: string[];
  transmissions: string[];
  bodies: string[];
}

export async function fetchCatalog(signal?: AbortSignal): Promise<Catalog> {
  const dto = await apiFetch<CatalogDto>("/catalog", { signal });
  return {
    brands: dto.brands,
    years: [...dto.years].sort((a, b) => b - a),
    fuels: dto.fuels,
    transmissions: dto.transmissions,
    bodies: dto.bodies,
  };
}
