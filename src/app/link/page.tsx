import type { Metadata } from "next";
import { ListingCheckView } from "@/components/estimator/ListingCheckView/ListingCheckView";

export const metadata: Metadata = {
  title: "Check a listing – Carvexa",
};

export default function LinkPage() {
  return <ListingCheckView />;
}
