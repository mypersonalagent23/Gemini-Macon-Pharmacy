import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Local Doctors & Prescribers",
  description:
    "Direct phone, fax, e-prescribing details, and provider coordination for Middle Georgia physicians and clinics partnering with Macon Pharmacy.",
};

export default function DoctorsPage() {
  return (
    <InteriorShell
      title="For Local Doctors & Clinics"
      subtitle="Direct pharmacist-to-prescriber communication for physicians, nurse practitioners, and clinics across Macon and Middle Georgia."
      breadcrumbLabel="Local Doctors"
    >
      <p>
        We partner closely with Middle Georgia medical practices to ensure your
        patients receive timely fills, clear counseling, and proactive
        communication when prior authorizations or formulary adjustments arise.
        When your staff calls Macon Pharmacy, you speak directly with our
        pharmacy team—never an automated national call center.
      </p>

      <h2 style={{ marginTop: "32px", fontSize: "1.45rem" }}>
        Quick Prescriber Directory
      </h2>
      <p style={{ marginTop: "6px" }}>
        Use the one-click copy buttons below when sending e-prescriptions, faxed
        orders, or clinic records.
      </p>

      <table className="data-table">
        <tbody>
          <tr>
            <th scope="row">Pharmacy Name</th>
            <td>
              <div className="copy-row">
                <span>{PHARMACY.name}</span>
                <CopyButton value={PHARMACY.name} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">Direct Phone</th>
            <td>
              <div className="copy-row">
                <span className="mono">{PHARMACY.phoneDisplay}</span>
                <CopyButton value={PHARMACY.phoneDisplay} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">Prescriber Fax</th>
            <td>
              <div className="copy-row">
                <span className="mono">{PHARMACY.faxDisplay}</span>
                <CopyButton value={PHARMACY.faxDisplay} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">Street Address</th>
            <td>
              <div className="copy-row">
                <span>{PHARMACY.fullAddress}</span>
                <CopyButton value={PHARMACY.fullAddress} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">NPI Number</th>
            <td>
              <div className="copy-row">
                <span className="mono">{PHARMACY.npi}</span>
                <CopyButton value={PHARMACY.npi} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">NCPDP Number</th>
            <td>
              <div className="copy-row">
                <span className="mono">{PHARMACY.ncpdp}</span>
                <CopyButton value={PHARMACY.ncpdp} />
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <h2 style={{ marginTop: "36px", fontSize: "1.45rem" }}>
        How We Support Your Patients
      </h2>
      <ul className="clean-list" style={{ marginTop: "14px" }}>
        <li>
          <strong>High local stock availability:</strong> We carry thousands of
          the medications most frequently prescribed by Middle Georgia providers,
          with 24–48 hour turnaround on special orders.
        </li>
        <li>
          <strong>Free local delivery:</strong> Helps homebound, senior, or
          busy patients stay adherent to prescribed regimens.
        </li>
        <li>
          <strong>Cost &amp; formulary troubleshooting:</strong> We work directly
          with patients on cash pricing, insurance coverage, and Medicare Part D
          reviews to reduce prescription abandonment.
        </li>
        <li>
          <strong>Direct pharmacist access:</strong> Reach Vijay Patel, RPh
          directly at{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>{" "}
          for clinical consultations or urgent clarifications.
        </li>
      </ul>
    </InteriorShell>
  );
}
