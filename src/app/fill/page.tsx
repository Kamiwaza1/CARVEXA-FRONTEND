import type { Metadata } from "next";
import { ManualEntryView } from "@/components/estimator/ManualEntryView/ManualEntryView";

export const metadata: Metadata = {
  title: "Enter the details – Carvexa",
};

export default function FillPage() {
  return <ManualEntryView />;
}
