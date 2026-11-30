import type { Metadata } from "next";
import Link from "next/link";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY, SERVICES } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Pharmacy Services",
  description:
    "Prescription filling, fast transfers, free local delivery, Medicare Part D reviews, Georgia Low-THC oil dispensing, and personal counseling at Macon Pharmacy.",
};

export default function ServicesPage() {
  return (
    <InteriorShell
      title="Pharmacy Services"
      subtitle="Reliable prescription care, free pickup and delivery, and personalized savings for patients across Macon and Middle Georgia."
      breadcrumbLabel="Services"
    >
      {SERVICES.map((service) => (
        <section
          key={service.id}
          id={service.id}
          className="service-entry"
        >
          <h2>{service.title}</h2>
          <p>{service.summary}</p>
          <ul className="clean-list">
            {service.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>
      ))}

      <div className="soft-callout" style={{ marginTop: "36px" }}>
        <h3>Ready to switch to Macon Pharmacy?</h3>
        <p>
          Moving your prescriptions takes less than five minutes. Call{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>{" "}
          or request a callback and we will contact your current pharmacy for
          you.
        </p>
        <div style={{ marginTop: "16px" }}>
          <Link href="/contact" className="btn btn-primary btn-sm">
            Request Prescription Transfer
          </Link>
        </div>
      </div>
    </InteriorShell>
  );
}
