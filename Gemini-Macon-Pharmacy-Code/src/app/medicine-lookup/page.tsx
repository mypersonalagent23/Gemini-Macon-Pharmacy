import type { Metadata } from "next";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Medicine Lookup",
  description:
    "Look up prescription medications, side effects, and drug interaction resources—or call Macon Pharmacy directly for personalized guidance.",
};

export default function MedicineLookupPage() {
  return (
    <InteriorShell
      title="Medicine Lookup"
      subtitle="Research prescription medications, dosage guidance, and potential side effects using trusted clinical references."
      breadcrumbLabel="Medicine Lookup"
    >
      <p>
        Understanding how your medications work—and what side effects or
        interactions to watch for—is an essential part of staying healthy. Below
        are reliable, physician- and pharmacist-trusted medication reference
        databases you can search anytime.
      </p>

      <div className="ruled-grid" style={{ marginTop: "24px" }}>
        <article className="ruled-item">
          <h3>MedlinePlus Drug Information (NIH)</h3>
          <p>
            Plain-language medication monographs maintained by the U.S. National
            Library of Medicine covering uses, precautions, and side effects.
          </p>
          <a
            href="https://medlineplus.gov/druginformation.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Open MedlinePlus Lookup &rarr;
          </a>
        </article>

        <article className="ruled-item">
          <h3>Drugs.com Medication &amp; Interaction Checker</h3>
          <p>
            Search prescription and over-the-counter medications, identify pills
            by imprint, and check potential drug-to-drug interactions.
          </p>
          <a
            href="https://www.drugs.com/drug_information.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Open Drugs.com Reference &rarr;
          </a>
        </article>
      </div>

      <div className="soft-callout" style={{ marginTop: "32px" }}>
        <h3>Always Check With Your Pharmacist Before Changing a Dose</h3>
        <p>
          Online medication databases are helpful for general education, but
          they do not know your complete medical history. If you have questions
          about a side effect, missed dose, or interaction between a
          prescription and an over-the-counter supplement, call{" "}
          <strong>{PHARMACY.pharmacistName}</strong> directly at{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>
          .
        </p>
        <p className="footnote" style={{ marginTop: "10px" }}>
          If you are experiencing a medical emergency or severe allergic
          reaction, call <strong>911</strong> immediately.
        </p>
      </div>
    </InteriorShell>
  );
}
