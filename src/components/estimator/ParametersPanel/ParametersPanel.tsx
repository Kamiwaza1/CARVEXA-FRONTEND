import { Calendar, Car, CarFront, Fuel, Gauge, IdCard, RotateCcw, SlidersHorizontal, Sparkles, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { FieldLabel } from "@/components/ui/FieldLabel/FieldLabel";
import { IconField } from "@/components/ui/IconField/IconField";
import { SegmentedControl } from "@/components/ui/SegmentedControl/SegmentedControl";
import { SelectField } from "@/components/ui/SelectField/SelectField";
import type { EstimatorForm } from "@/hooks/useEstimator";
import { humanize } from "@/lib/format";
import type { Catalog } from "@/types/pricing";
import styles from "./ParametersPanel.module.css";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: humanize(value) }));

interface ParametersPanelProps {
  /** null while the catalog is loading or unavailable; controls are then disabled. */
  catalog: Catalog | null;
  form: EstimatorForm;
  models: string[];
  isValid: boolean;
  isSubmitting: boolean;
  onBrandChange: (brand: string) => void;
  onFieldChange: <K extends keyof EstimatorForm>(key: K, value: EstimatorForm[K]) => void;
  onReset: () => void;
  onSubmit: () => void;
}

export function ParametersPanel({
  catalog,
  form,
  models,
  isValid,
  isSubmitting,
  onBrandChange,
  onFieldChange,
  onReset,
  onSubmit,
}: ParametersPanelProps) {
  const disabled = catalog === null;

  return (
    <Card as="aside" className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <SlidersHorizontal size={18} color="#111111" />
          Vehicle Parameters
        </h2>
        <Button variant="ghost" onClick={onReset} title="Reset to default">
          <RotateCcw size={14} />
          Reset
        </Button>
      </div>

      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <div className={styles.section}>
          <FieldLabel>Transmission</FieldLabel>
          <SegmentedControl
            options={toOptions(catalog?.transmissions ?? ["manual", "automatic"])}
            value={form.transmission}
            onChange={(value) => onFieldChange("transmission", value)}
            disabled={disabled}
          />
        </div>

        <SelectField
          id="brand"
          label="Brand"
          icon={Car}
          value={form.brand}
          options={(catalog?.brands ?? []).map((b) => ({ value: b.brand, label: b.brand }))}
          onChange={onBrandChange}
          disabled={disabled}
        />
        <SelectField
          id="model"
          label="Model"
          icon={Tag}
          value={form.model}
          options={models.map((m) => ({ value: m, label: m }))}
          onChange={(value) => onFieldChange("model", value)}
          disabled={disabled}
        />

        <div className={styles.twoColumns}>
          <SelectField
            id="year"
            label="Model Year"
            icon={Calendar}
            value={form.year}
            options={(catalog?.years ?? []).map((y) => ({ value: y, label: String(y) }))}
            onChange={(value) => onFieldChange("year", Number(value))}
            disabled={disabled}
          />
          <div className={styles.section}>
            <FieldLabel htmlFor="mileage">Odometer (km)</FieldLabel>
            <IconField icon={Gauge}>
              <input
                id="mileage"
                type="number"
                inputMode="numeric"
                min={0}
                max={1_000_000}
                step={1000}
                placeholder="e.g. 60000…"
                value={form.mileageKm}
                onChange={(e) => onFieldChange("mileageKm", e.target.value)}
                disabled={disabled}
              />
            </IconField>
          </div>
        </div>

        <SelectField
          id="fuel"
          label="Fuel"
          icon={Fuel}
          value={form.fuel}
          options={toOptions(catalog?.fuels ?? [])}
          onChange={(value) => onFieldChange("fuel", value)}
          disabled={disabled}
        />

        <SelectField
          id="body"
          label="Body Type"
          icon={CarFront}
          value={form.body}
          options={toOptions(catalog?.bodies ?? [])}
          onChange={(value) => onFieldChange("body", value)}
          disabled={disabled}
        />

        <div className={styles.section}>
          <FieldLabel htmlFor="license-plate">License plate (optional)</FieldLabel>
          <IconField icon={IdCard}>
            <input
              id="license-plate"
              type="text"
              maxLength={8}
              autoComplete="off"
              placeholder="e.g. GGZ-52-H"
              value={form.licensePlate}
              onChange={(e) => onFieldChange("licensePlate", e.target.value.toUpperCase())}
              disabled={disabled}
            />
          </IconField>
        </div>

        <Button
          type="submit"
          fullWidth
          className={styles.submit}
          disabled={!isValid || isSubmitting}
          aria-describedby={!isValid ? "estimate-hint" : undefined}
        >
          <Sparkles size={18} />
          {isSubmitting ? "Estimating…" : "Estimate price"}
        </Button>
        {!isValid && !disabled && (
          <p id="estimate-hint" className={styles.hint}>
            Add the odometer reading to get an estimate.
          </p>
        )}
      </form>
    </Card>
  );
}
