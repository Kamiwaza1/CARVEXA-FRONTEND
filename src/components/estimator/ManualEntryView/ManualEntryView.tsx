"use client";

import { Button } from "@/components/ui/Button/Button";
import { Notice } from "@/components/ui/Notice/Notice";
import { Toast } from "@/components/ui/Toast/Toast";
import { useCatalog } from "@/hooks/useCatalog";
import { useEstimator } from "@/hooks/useEstimator";
import { useToast } from "@/hooks/useToast";
import { formatMoney } from "@/lib/format";
import { EstimateDetails } from "../EstimateDetails/EstimateDetails";
import { ExportCard } from "../ExportCard/ExportCard";
import { MetricsGrid } from "../MetricsGrid/MetricsGrid";
import { ParametersPanel } from "../ParametersPanel/ParametersPanel";
import { ValuationHero } from "../ValuationHero/ValuationHero";
import styles from "./ManualEntryView.module.css";

export function ManualEntryView() {
  const { toastMessage, showToast } = useToast();
  const catalogState = useCatalog();
  const catalog = catalogState.status === "ready" ? catalogState.catalog : null;
  const estimator = useEstimator(catalog);

  const { form, result } = estimator;
  const estimate = result.status === "success" ? result.estimate : null;

  const copySummary = async () => {
    if (!estimate) return;
    const summary =
      `${form.brand} ${form.model} (${form.year}), ${form.mileageKm} km: ` +
      `${formatMoney(estimate.price, estimate.currency)} ` +
      `(range ${formatMoney(estimate.rangeLow, estimate.currency)} – ${formatMoney(estimate.rangeHigh, estimate.currency)})`;
    try {
      await navigator.clipboard.writeText(summary);
      showToast("Summary copied to clipboard");
    } catch {
      showToast("Could not copy to clipboard");
    }
  };

  return (
    <>
      <div className={styles.grid}>
        <ParametersPanel
          catalog={catalog}
          form={form}
          models={estimator.models}
          isValid={estimator.isValid}
          isSubmitting={result.status === "loading"}
          onBrandChange={estimator.setBrand}
          onFieldChange={estimator.setField}
          onReset={estimator.reset}
          onSubmit={estimator.submit}
        />

        <section className={styles.analytics}>
          {catalogState.status === "loading" && (
            <Notice aria-busy="true">Loading vehicle catalog…</Notice>
          )}
          {catalogState.status === "error" && (
            <Notice tone="error" className={styles.errorNotice}>
              <span>{catalogState.message}</span>
              <Button variant="secondary" onClick={catalogState.retry}>
                Try again
              </Button>
            </Notice>
          )}
          {result.status === "error" && (
            <Notice tone="error">{result.message}</Notice>
          )}

          <ValuationHero
            estimate={estimate}
            isLoading={result.status === "loading"}
          />
          <MetricsGrid
            year={form.year}
            mileageKm={estimator.mileage}
            estimate={estimate}
          />
          <div className={styles.bottomRow}>
            <EstimateDetails
              estimate={estimate}
              licensePlate={form.licensePlate}
            />
            <ExportCard
              disabled={!estimate}
              onPrint={() => window.print()}
              onCopy={copySummary}
            />
          </div>
        </section>
      </div>
      <Toast message={toastMessage} />
    </>
  );
}
