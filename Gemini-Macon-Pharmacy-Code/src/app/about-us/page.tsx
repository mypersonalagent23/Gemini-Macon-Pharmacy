import type { Metadata } from "next";
import { ActionButtons } from "@/components/ActionButtons";
import { FillerMarker } from "@/components/FillerMarker";
import { PharmacistPhoto } from "@/components/PharmacistPhoto";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Macon Pharmacy is a locally owned independent pharmacy serving Macon and the surrounding Middle Georgia community. Vijay Patel is the pharmacist.",
};

export default function AboutPage() {
  return (
    <InteriorShell
      title="Local pharmacy care, with personal attention."
      subtitle="Macon Pharmacy is a locally owned independent pharmacy serving Macon and the surrounding Middle Georgia community."
      breadcrumbLabel="About Us"
    >
      <p>
        We help patients with prescription medications, over-the-counter
        products, and questions about their everyday medication needs. Our
        approach is straightforward: listen, explain things clearly, and help
        you understand your next steps.
      </p>
      <p>
        Whether you&apos;re filling a prescription, asking about costs, or
        looking for guidance from a pharmacist, we welcome the opportunity to
        help.
      </p>

      <section className="service-entry" style={{ marginTop: "12px" }}>
        <span className="section-label">Pharmacist</span>
        <h2>
          {PHARMACY.pharmacistName} — {PHARMACY.pharmacistRole}
        </h2>
        <div className="feature-split" style={{ gap: "32px", marginTop: "18px" }}>
          <PharmacistPhoto />
          <div>
            <p>
              {PHARMACY.pharmacistName} is the pharmacist at Macon Pharmacy. Stop
              by or call to ask about your medications, discuss an
              over-the-counter product, or get help with your prescription
              needs.
            </p>
            <ActionButtons
              size="sm"
              actions={[
                { label: "Explore Our Services", href: "/services" },
                { label: "Visit Our Pharmacy", href: "/contact-us" },
              ]}
            />
          </div>
        </div>
      </section>

      <h2 style={{ fontSize: "1.45rem", marginTop: "8px" }}>
        Background, education, and pharmacy story
      </h2>
      <FillerMarker />
    </InteriorShell>
  );
}
