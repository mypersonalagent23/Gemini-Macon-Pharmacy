import type { Metadata } from "next";
import Link from "next/link";
import { ActionButtons } from "@/components/ActionButtons";
import { FillerMarker } from "@/components/FillerMarker";
import { InteriorShell } from "@/components/InteriorShell";
import { DELIVERY_STEPS, PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Free Delivery",
  description:
    "Macon Pharmacy offers free pickup and delivery. Call to check availability at your address and arrange your order.",
};

export default function DeliveryPage() {
  return (
    <InteriorShell
      title="Your prescriptions, delivered."
      subtitle="Macon Pharmacy offers free pickup and delivery to help make prescription care more convenient."
      breadcrumbLabel="Free Delivery"
      parentCrumb={{ href: "/services", label: "Services" }}
    >
      <p>
        Contact our team to check availability at your address, discuss your
        prescription needs, and arrange service.
      </p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "28px" }}>
        How to get started
      </h2>
      <ol className="step-list">
        {DELIVERY_STEPS.map((step, index) => (
          <li key={step.title}>
            <h3>
              {index + 1}. {step.title}
            </h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>

      <ActionButtons
        actions={[{ label: "Call About Delivery", href: PHARMACY.phoneHref }]}
      />

      <p style={{ marginTop: "28px" }}>
        Already{" "}
        <Link href="/refill">requesting a refill</Link>? Let our team know that
        you would like to discuss delivery.
      </p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "32px" }}>
        Service area and schedule
      </h2>
      <FillerMarker />
    </InteriorShell>
  );
}
