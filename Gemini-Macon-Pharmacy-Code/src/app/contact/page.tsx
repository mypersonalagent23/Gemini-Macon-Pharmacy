import type { Metadata } from "next";
import { CallbackForm } from "@/components/CallbackForm";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Contact, Refills & Transfers",
  description:
    "Call Macon Pharmacy at (478) 812-8980, visit 4683 Log Cabin Dr. in Macon, GA, or submit a HIPAA-conscious callback request for refills and transfers.",
};

export default function ContactPage() {
  return (
    <InteriorShell
      title="Contact, Refills & Transfers"
      subtitle="Call us directly for the fastest service, stop by on Log Cabin Drive, or request a pharmacist callback below."
      breadcrumbLabel="Contact"
    >
      <div className="ruled-grid" style={{ marginBottom: "36px" }}>
        <div className="ruled-item" style={{ paddingTop: 0, borderTop: "none" }}>
          <h3>Call or Fax</h3>
          <p>
            Phone:{" "}
            <a href={PHARMACY.phoneHref} className="mono" style={{ fontWeight: 700 }}>
              {PHARMACY.phoneDisplay}
            </a>
            <br />
            Fax: <span className="mono">{PHARMACY.faxDisplay}</span>
          </p>
        </div>
        <div className="ruled-item" style={{ paddingTop: 0, borderTop: "none" }}>
          <h3>Visit Westside Macon</h3>
          <p>
            {PHARMACY.addressLine1}
            <br />
            {PHARMACY.addressLine2}
          </p>
          <a
            href={PHARMACY.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
            style={{ marginTop: "4px" }}
          >
            Open in Google Maps &rarr;
          </a>
        </div>
      </div>

      {PHARMACY.refillPortalUrl ? (
        <div className="soft-callout" style={{ marginBottom: "32px" }}>
          <h3>Online Refill Portal</h3>
          <p>
            Submit encrypted refill requests directly through our HIPAA-compliant
            patient refill portal.
          </p>
          <a
            href={PHARMACY.refillPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-blue btn-sm"
            style={{ marginTop: "10px" }}
          >
            Open Secure Refill Portal
          </a>
        </div>
      ) : null}

      <h2 style={{ fontSize: "1.5rem", marginBottom: "14px" }}>
        Request a Callback or Transfer
      </h2>
      <CallbackForm />
    </InteriorShell>
  );
}
