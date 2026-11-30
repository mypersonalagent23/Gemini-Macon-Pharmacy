import type { Metadata } from "next";
import { ActionButtons } from "@/components/ActionButtons";
import { FillerMarker } from "@/components/FillerMarker";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Special Offers",
  description:
    "Current in-store offers at Macon Pharmacy. Call the pharmacy for product availability, pricing, and any offer conditions.",
};

export default function SpecialOffersPage() {
  return (
    <InteriorShell
      title="Current offers at Macon Pharmacy."
      subtitle="Explore our current in-store offers. Contact our team for product availability, pricing, and any offer conditions."
      breadcrumbLabel="Special Offers"
    >
      <FillerMarker />
      <ActionButtons
        actions={[
          { label: "Ask About Current Offers", href: PHARMACY.phoneHref },
        ]}
      />
    </InteriorShell>
  );
}
