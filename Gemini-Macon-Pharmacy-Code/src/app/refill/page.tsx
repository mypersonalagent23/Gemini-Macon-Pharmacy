import type { Metadata } from "next";
import { ActionButtons } from "@/components/ActionButtons";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Refill a Prescription",
  description:
    "Request your next refill by calling Macon Pharmacy at (478) 812-8980. Have your prescription number ready. Please wait for confirmation before pickup.",
};

const refillActions = [
  { label: "Call to Request a Refill", href: PHARMACY.phoneHref },
  { label: "Call the Pharmacy", href: PHARMACY.phoneHref },
] as const;

export default function RefillPage() {
  return (
    <InteriorShell
      title="Ready for your next refill?"
      subtitle="Request your next refill with Macon Pharmacy. Have your prescription number and contact information ready so our team can help identify your prescription."
      breadcrumbLabel="Refill a Prescription"
    >
      <p>
        We&apos;ll review your request and confirm the next steps for pickup or
        delivery.
      </p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "28px" }}>
        Need help finding your prescription number?
      </h2>
      <p>Call our team for assistance.</p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "28px" }}>
        Before coming to pick up
      </h2>
      <p>Please wait for confirmation that your prescription is ready.</p>

      <ActionButtons actions={refillActions} />
    </InteriorShell>
  );
}
