import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { FillerMarker } from "@/components/FillerMarker";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Prescriber Contact",
  description:
    "Phone, fax, and address for prescribers contacting Macon Pharmacy at 4683 Log Cabin Dr., Macon, GA.",
};

export default function DoctorsPage() {
  return (
    <InteriorShell
      title="Prescriber contact details"
      subtitle="Call Macon Pharmacy to coordinate a prescription. Do not send prescription numbers, medication names, dates of birth, or other health information through this website."
      breadcrumbLabel="Prescriber Contact"
    >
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
            <th scope="row">Phone</th>
            <td>
              <div className="copy-row">
                <a href={PHARMACY.phoneHref} className="mono">
                  {PHARMACY.phoneDisplay}
                </a>
                <CopyButton value={PHARMACY.phoneDisplay} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">Fax</th>
            <td>
              <div className="copy-row">
                <span className="mono">{PHARMACY.faxDisplay}</span>
                <CopyButton value={PHARMACY.faxDisplay} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">Address</th>
            <td>
              <div className="copy-row">
                <span>{PHARMACY.fullAddress}</span>
                <CopyButton value={PHARMACY.fullAddress} />
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row">Hours</th>
            <td>
              {PHARMACY.hoursShort}
              <br />
              {PHARMACY.hoursWeekendLine}
            </td>
          </tr>
          <tr>
            <th scope="row">NPI</th>
            <td>
              <FillerMarker />
            </td>
          </tr>
          <tr>
            <th scope="row">NCPDP</th>
            <td>
              <FillerMarker />
            </td>
          </tr>
        </tbody>
      </table>
    </InteriorShell>
  );
}
