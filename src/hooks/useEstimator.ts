"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { estimatePrice } from "@/lib/api/pricing";
import type { CarSpec, Catalog, PriceEstimate } from "@/types/pricing";

/** What the user has chosen so far; anything missing falls back to the catalog defaults. */
export interface EstimatorForm {
  brand: string;
  model: string;
  year: number | "";
  /** Kept as text so the field can be empty while typing. */
  mileageKm: string;
  fuel: string;
  transmission: string;
  body: string;
  /** Optional, only used to link to RDW; never sent to the price API. */
  licensePlate: string;
}

export type EstimateState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; estimate: PriceEstimate }
  | { status: "error"; message: string };

const MAX_MILEAGE_KM = 1_000_000;

function pickValid(choice: string | undefined, options: string[], preferred: string): string {
  if (choice !== undefined && options.includes(choice)) return choice;
  return options.includes(preferred) ? preferred : (options[0] ?? "");
}

function resolveForm(catalog: Catalog | null, choice: Partial<EstimatorForm>): EstimatorForm {
  const brands = catalog?.brands ?? [];
  const brand = brands.find((b) => b.brand === choice.brand) ?? brands[0];
  const years = catalog?.years ?? [];

  return {
    brand: brand?.brand ?? "",
    model: pickValid(choice.model, brand?.models ?? [], ""),
    year: choice.year !== undefined && years.includes(Number(choice.year)) ? choice.year : (years[0] ?? ""),
    mileageKm: choice.mileageKm ?? "",
    fuel: pickValid(choice.fuel, catalog?.fuels ?? [], "petrol"),
    transmission: pickValid(choice.transmission, catalog?.transmissions ?? [], "manual"),
    body: pickValid(choice.body, catalog?.bodies ?? [], "unknown"),
    licensePlate: choice.licensePlate ?? "",
  };
}

export function useEstimator(catalog: Catalog | null) {
  const [choice, setChoice] = useState<Partial<EstimatorForm>>({});
  const [result, setResult] = useState<EstimateState>({ status: "idle" });
  const controller = useRef<AbortController>(undefined);

  useEffect(() => () => controller.current?.abort(), []);

  const form = useMemo(() => resolveForm(catalog, choice), [catalog, choice]);
  const models = useMemo(
    () => catalog?.brands.find((b) => b.brand === form.brand)?.models ?? [],
    [catalog, form.brand],
  );

  const mileage = Number(form.mileageKm);
  const isValid =
    catalog !== null &&
    form.brand !== "" &&
    form.model !== "" &&
    form.year !== "" &&
    form.mileageKm.trim() !== "" &&
    Number.isInteger(mileage) &&
    mileage >= 0 &&
    mileage <= MAX_MILEAGE_KM;

  const setField = <K extends keyof EstimatorForm>(key: K, value: EstimatorForm[K]) =>
    setChoice((prev) => ({ ...prev, [key]: value }));

  // Changing brand drops the model so it falls back to the new brand's first model.
  const setBrand = (brand: string) => setChoice((prev) => ({ ...prev, brand, model: undefined }));

  const reset = () => {
    controller.current?.abort();
    setChoice({});
    setResult({ status: "idle" });
  };

  const submit = async () => {
    if (!isValid || form.year === "") return;

    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setResult({ status: "loading" });

    const spec: CarSpec = {
      brand: form.brand,
      model: form.model,
      year: form.year,
      mileageKm: mileage,
      fuel: form.fuel,
      transmission: form.transmission,
      body: form.body,
    };

    try {
      const estimate = await estimatePrice(spec, current.signal);
      setResult({ status: "success", estimate });
    } catch (error) {
      if (current.signal.aborted) return;
      setResult({
        status: "error",
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  };

  return { form, models, isValid, mileage: form.mileageKm.trim() === "" ? null : mileage, result, setField, setBrand, reset, submit };
}
