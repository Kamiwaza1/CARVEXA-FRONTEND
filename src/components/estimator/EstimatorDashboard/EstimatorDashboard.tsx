"use client";

import { History } from "lucide-react";
import { useState } from "react";
import { HistoryModal } from "@/components/history/HistoryModal/HistoryModal";
import { ListingResult } from "@/components/listing/ListingResult/ListingResult";
import { ListingUrlPanel } from "@/components/listing/ListingUrlPanel/ListingUrlPanel";
import { Button } from "@/components/ui/Button/Button";
import { Notice } from "@/components/ui/Notice/Notice";
import { SegmentedControl } from "@/components/ui/SegmentedControl/SegmentedControl";
import { Toast } from "@/components/ui/Toast/Toast";
import { useCatalog } from "@/hooks/useCatalog";
import { useEstimator } from "@/hooks/useEstimator";
import { useHistory } from "@/hooks/useHistory";
import { useListingChecker } from "@/hooks/useListingChecker";
import { useToast } from "@/hooks/useToast";
import { formatMoney } from "@/lib/format";
import { EstimateDetails } from "../EstimateDetails/EstimateDetails";
import { ExportCard } from "../ExportCard/ExportCard";
import { MetricsGrid } from "../MetricsGrid/MetricsGrid";
import { ParametersPanel } from "../ParametersPanel/ParametersPanel";
import { ValuationHero } from "../ValuationHero/ValuationHero";
import styles from "./EstimatorDashboard.module.css";

type Mode = "manual" | "listing";

const MODE_OPTIONS = [
  { value: "manual" as const, label: "Manual Entry" },
  { value: "listing" as const, label: "Check a Listing" },
];

export function EstimatorDashboard() {
  const [mode, setMode] = useState<Mode>("manual");

  const catalogState = useCatalog();
  const catalog = catalogState.status === "ready" ? catalogState.catalog : null;
  const estimator = useEstimator(catalog);
  const listingChecker = useListingChecker();
  const history = useHistory();
  const { toastMessage, showToast } = useToast();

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
    <div className={styles.page}>
      <main className={styles.frame}>
        <header className={styles.header}>
          <h1 className={styles.heading}>CARVEXA</h1>
          <div className={styles.headerRow}>
            <div className={styles.headerActions}>
              <SegmentedControl options={MODE_OPTIONS} value={mode} onChange={setMode} />
              <Button variant="secondary" onClick={history.open}>
                <History size={15} />
                History
              </Button>
            </div>
          </div>
        </header>

        {mode === "manual" ? (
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
              {catalogState.status === "loading" && <Notice aria-busy="true">Loading vehicle catalog…</Notice>}
              {catalogState.status === "error" && (
                <Notice tone="error" className={styles.errorNotice}>
                  <span>{catalogState.message}</span>
                  <Button variant="secondary" onClick={catalogState.retry}>
                    Try again
                  </Button>
                </Notice>
              )}
              {result.status === "error" && <Notice tone="error">{result.message}</Notice>}

              <ValuationHero estimate={estimate} isLoading={result.status === "loading"} />
              <MetricsGrid year={form.year} mileageKm={estimator.mileage} estimate={estimate} />
              <div className={styles.bottomRow}>
                <EstimateDetails estimate={estimate} licensePlate={form.licensePlate} />
                <ExportCard disabled={!estimate} onPrint={() => window.print()} onCopy={copySummary} />
              </div>
            </section>
          </div>
        ) : (
          <div className={styles.grid}>
            <ListingUrlPanel
              url={listingChecker.url}
              isValid={listingChecker.isValid}
              isSubmitting={listingChecker.state.status === "loading"}
              onUrlChange={listingChecker.setUrl}
              onReset={listingChecker.reset}
              onSubmit={listingChecker.submit}
            />

            <section className={styles.analytics}>
              {listingChecker.state.status === "error" && <Notice tone="error">{listingChecker.state.message}</Notice>}
              {listingChecker.state.status === "loading" && <Notice aria-busy="true">Fetching and pricing the listing…</Notice>}
              {listingChecker.state.status === "idle" && (
                <Notice>Paste a Marktplaats or AutoScout24 listing URL to check its price.</Notice>
              )}
              {listingChecker.state.status === "success" && <ListingResult evaluation={listingChecker.state.result} />}
            </section>
          </div>
        )}
      </main>

      <HistoryModal open={history.isOpen} state={history.state} onClose={history.close} onRetry={history.retry} />
      <Toast message={toastMessage} />
    </div>
  );
}
