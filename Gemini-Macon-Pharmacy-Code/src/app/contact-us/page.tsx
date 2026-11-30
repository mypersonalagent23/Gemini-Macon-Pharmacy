import type { Metadata } from "next";
import Link from "next/link";
import { ActionButtons } from "@/components/ActionButtons";
import { FillerMarker } from "@/components/FillerMarker";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Visit & Contact",
  description:
    "Visit Macon Pharmacy at 4683 Log Cabin Dr., Macon, GA 31204, or call (478) 812-8980. Monday–Friday 8:00 am–6:00 pm. Saturday and Sunday closed.",
};

export default function ContactPage() {
  return (
    <InteriorShell
      title="Stop by. Call us. We're here to help."
      subtitle="Have a question about a prescription, delivery, insurance, or an item in the pharmacy? Contact our team or visit us on Log Cabin Drive."
      breadcrumbLabel="Visit & Contact"
    >
      <table className="data-table">
        <tbody>
          <tr>
            <th scope="row">Address</th>
            <td>{PHARMACY.fullAddress}</td>
          </tr>
          <tr>
            <th scope="row">Phone</th>
            <td>
              <a href={PHARMACY.phoneHref} className="mono">
                {PHARMACY.phoneDisplay}
              </a>
            </td>
          </tr>
          <tr>
            <th scope="row">Fax</th>
            <td className="mono">{PHARMACY.faxDisplay}</td>
          </tr>
          <tr>
            <th scope="row">{PHARMACY.hoursWeekday}</th>
            <td>{PHARMACY.hoursWeekdayTime}</td>
          </tr>
          <tr>
            <th scope="row">{PHARMACY.hoursWeekend}</th>
            <td>{PHARMACY.hoursWeekendTime}</td>
          </tr>
        </tbody>
      </table>

      <h2 style={{ fontSize: "1.35rem", marginTop: "8px" }}>Holiday hours</h2>
      <FillerMarker />

      <ActionButtons
        actions={[
          { label: "Call the Pharmacy", href: PHARMACY.phoneHref },
          { label: "Get Directions", href: PHARMACY.mapsUrl },
        ]}
      />

      <p style={{ marginTop: "28px" }}>
        Looking to refill or transfer a prescription? Use the dedicated links
        below to find the right next step.
      </p>
      <p>
        <Link href="/refill" className="text-link">
          Refill a Prescription &rarr;
        </Link>
        <br />
        <Link href="/transfer" className="text-link">
          Transfer to Us &rarr;
        </Link>
      </p>
    </InteriorShell>
  );
}
