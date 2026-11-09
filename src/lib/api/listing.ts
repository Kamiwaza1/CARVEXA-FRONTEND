import type { ListingEvaluation, ListingSource, ListingVerdict } from "@/types/pricing";
import { apiFetch } from "./client";
import { mapPriceEstimate, type PriceEstimateDto } from "./priceEstimateDto";

interface ScrapedListingDto {
  source: string;
  url: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  mileage_km: number;
  fuel: string;
  transmission: string;
  body: string;
  power_kw: number | null;
  doors: number | null;
  listed_price_eur: number | null;
  image_urls: string[];
  is_auction_bid: boolean | null;
  license_plate: string | null;
}

interface ListingEvaluationDto {
  result_id: string | null;
  listing: ScrapedListingDto;
  estimate: PriceEstimateDto;
  verdict: string;
  diff_pct: number | null;
}

function mapEvaluation(dto: ListingEvaluationDto): ListingEvaluation {
  return {
    resultId: dto.result_id,
    listing: {
      source: dto.listing.source as ListingSource,
      url: dto.listing.url,
      title: dto.listing.title,
      brand: dto.listing.brand,
      model: dto.listing.model,
      year: dto.listing.year,
      mileageKm: dto.listing.mileage_km,
      fuel: dto.listing.fuel,
      transmission: dto.listing.transmission,
      body: dto.listing.body,
      powerKw: dto.listing.power_kw,
      doors: dto.listing.doors,
      listedPriceEur: dto.listing.listed_price_eur,
      imageUrls: dto.listing.image_urls,
      isAuctionBid: dto.listing.is_auction_bid,
      licensePlate: dto.listing.license_plate,
    },
    estimate: mapPriceEstimate(dto.estimate),
    verdict: dto.verdict as ListingVerdict,
    diffPct: dto.diff_pct,
  };
}

export async function evaluateListing(url: string, signal?: AbortSignal): Promise<ListingEvaluation> {
  const dto = await apiFetch<ListingEvaluationDto>("/listing/evaluate", {
    method: "POST",
    signal,
    body: JSON.stringify({ url }),
  });
  return mapEvaluation(dto);
}

/** A previously saved listing check; 404 (ApiError) if it isn't this browser's. */
export async function fetchListingResult(id: string, signal?: AbortSignal): Promise<ListingEvaluation> {
  const dto = await apiFetch<ListingEvaluationDto>(`/listing/results/${id}`, { method: "GET", signal });
  return mapEvaluation(dto);
}
