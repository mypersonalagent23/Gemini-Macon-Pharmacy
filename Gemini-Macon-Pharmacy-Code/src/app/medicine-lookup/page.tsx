import type { Metadata } from "next";
import { ActionButtons } from "@/components/ActionButtons";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Medication Information",
  description:
    "Find general information about prescription medicines, including their uses and possible side effects. For questions about your own medications, call Macon Pharmacy.",
};

export default function MedicineLookupPage() {
  return (
    <InteriorShell
      title="Learn more about your medications."
      subtitle="Find general information about prescription medicines, including their uses and possible side effects."
      breadcrumbLabel="Medication Information"
    >
      <p>
        For questions about your own medications, interactions, or instructions,
        speak with our pharmacist.
      </p>

      <ActionButtons
        actions={[
          {
            label: "Look Up a Medication",
            href: PHARMACY.medicationLookupUrl,
          },
          { label: "Ask Our Pharmacist", href: PHARMACY.phoneHref },
        ]}
      />

      <div className="ruled-grid" style={{ marginTop: "28px" }}>
        <article className="ruled-item">
          <h2>MedlinePlus Drug Information</h2>
          <p>
            General information from the U.S. National Library of Medicine about
            prescription medicines, including their uses and possible side
            effects.
          </p>
          <a
            href={PHARMACY.medicationLookupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Look Up a Medication &rarr;
          </a>
        </article>

        <article className="ruled-item">
          <h2>Drugs.com</h2>
          <p>
            General information about prescription medicines, including their
            uses and possible side effects.
          </p>
          <a
            href={PHARMACY.drugsComLookupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Open Drugs.com &rarr;
          </a>
        </article>
      </div>
    </InteriorShell>
  );
}
