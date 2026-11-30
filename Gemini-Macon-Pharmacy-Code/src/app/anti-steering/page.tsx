import type { Metadata } from "next";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "GPA Anti-Steering Notice",
  description:
    "Know your rights under Georgia pharmacy anti-steering protections if a PBM or insurer pressures you away from your local independent pharmacy.",
};

export default function AntiSteeringPage() {
  return (
    <InteriorShell
      title="Georgia Pharmacy Anti-Steering Notice"
      subtitle="Know your rights if you feel pressured away from your chosen community pharmacy."
      breadcrumbLabel="GPA Anti-Steering Notice"
    >
      <h2 style={{ fontSize: "1.45rem", marginBottom: "12px" }}>
        Are You Being Steered Away From Your Regular Pharmacy?
      </h2>
      <p>
        Georgia law restricts Pharmacy Benefit Managers (PBMs) from improperly
        steering patients away from independent community pharmacies toward
        PBM-owned mail-order or affiliated retail pharmacies.
      </p>
      <p>
        If you receive letters, phone calls, or misleading notices telling you
        that you must leave Macon Pharmacy or switch to a mail-order pharmacy
        owned by your benefit manager, please bring that notice to our counter
        or call us so we can review your options together.
      </p>

      <h3 style={{ marginTop: "28px", marginBottom: "10px" }}>
        What You Can Do
      </h3>
      <ul className="clean-list">
        <li>
          Keep copies of any letters, envelopes, or call notes instructing you
          to transfer prescriptions away from your local pharmacy.
        </li>
        <li>
          Ask our pharmacy team at{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>{" "}
          to verify whether your plan actually covers fills at Macon Pharmacy.
        </li>
        <li>
          Learn more about patient pharmacy choice protections through the{" "}
          <a
            href="https://www.gpha.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Georgia Pharmacy Association (GPhA)
          </a>{" "}
          or the Georgia Office of Commissioner of Insurance and Safety Fire.
        </li>
      </ul>
    </InteriorShell>
  );
}
