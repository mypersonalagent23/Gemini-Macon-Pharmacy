import type { Metadata } from "next";
import { ActionButtons } from "@/components/ActionButtons";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY, TRANSFER_STEPS } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Transfer to Us",
  description:
    "Contact Macon Pharmacy at (478) 812-8980 to ask about transferring eligible prescriptions. The team will review your request and explain the next steps.",
};

const transferActions = [
  { label: "Call to Start a Transfer", href: PHARMACY.phoneHref },
  { label: "Call With Questions", href: PHARMACY.phoneHref },
] as const;

export default function TransferPage() {
  return (
    <InteriorShell
      title="Make Macon Pharmacy your pharmacy."
      subtitle="Looking for local prescription care and a pharmacist you can talk to? Contact Macon Pharmacy to get started."
      breadcrumbLabel="Transfer to Us"
    >
      <p>
        Our team will review your prescription needs, confirm whether a transfer
        is possible, and explain the next steps.
      </p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "28px" }}>How it works</h2>
      <ol className="step-list">
        {TRANSFER_STEPS.map((step, index) => (
          <li key={step.title}>
            <h3>
              {index + 1}. {step.title}
            </h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>

      <h2 style={{ fontSize: "1.45rem", marginTop: "32px" }}>
        Have a new prescription instead?
      </h2>
      <p>Call us or stop by to discuss how to get started.</p>

      <ActionButtons actions={transferActions} />
    </InteriorShell>
  );
}
