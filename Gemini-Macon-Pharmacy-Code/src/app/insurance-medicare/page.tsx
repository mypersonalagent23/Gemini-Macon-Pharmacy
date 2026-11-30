import type { Metadata } from "next";
import { ActionButtons } from "@/components/ActionButtons";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Insurance & Medicare",
  description:
    "Macon Pharmacy accepts most insurance plans and can discuss cash pricing and Medicare Part D reviews. Call to check your specific coverage.",
};

export default function InsuranceMedicarePage() {
  return (
    <InteriorShell
      title="Understand your prescription coverage and payment options."
      breadcrumbLabel="Insurance & Medicare"
    >
      <section className="service-entry">
        <h2>Have prescription insurance?</h2>
        <p>
          Macon Pharmacy accepts most insurance plans. Contact us with your plan
          information so our team can check whether we can fill your
          prescription through your coverage.
        </p>
        <p>
          Coverage and out-of-pocket costs depend on your specific plan and
          prescription.
        </p>
      </section>

      <section className="service-entry">
        <h2>Paying without insurance?</h2>
        <p>
          Ask our team about cash pricing for your prescription. We can help
          you understand the available payment options before you decide how to
          proceed.
        </p>
      </section>

      <section className="service-entry">
        <h2>Questions about Medicare Part D?</h2>
        <p>
          Ask about our Medicare Part D review service. Contact the pharmacy to
          learn what assistance is available and what information to bring.
        </p>
        <ActionButtons
          actions={[
            {
              label: "Ask About Coverage or Pricing",
              href: PHARMACY.phoneHref,
            },
          ]}
        />
      </section>
    </InteriorShell>
  );
}
