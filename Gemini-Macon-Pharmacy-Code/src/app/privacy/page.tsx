import type { Metadata } from "next";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Privacy & HIPAA Policy",
  description:
    "Website privacy practices and HIPAA patient health information protections at Macon Pharmacy.",
};

export default function PrivacyPage() {
  return (
    <InteriorShell
      title="Privacy & HIPAA Policy"
      subtitle="How Macon Pharmacy protects your personal and health information both online and in our pharmacy."
      breadcrumbLabel="Privacy Policy"
    >
      <h2 style={{ fontSize: "1.45rem", marginBottom: "10px" }}>
        Notice of Privacy Practices (HIPAA)
      </h2>
      <p>
        Macon Pharmacy is committed to protecting the confidentiality and
        security of your Protected Health Information (PHI) in full compliance
        with the Health Insurance Portability and Accountability Act (HIPAA) and
        Georgia state pharmacy laws. A full printed copy of our Notice of
        Privacy Practices is available at our pharmacy counter upon request.
      </p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "32px", marginBottom: "10px" }}>
        Website Information &amp; Callback Requests
      </h2>
      <p>
        This website is designed as an informational resource for Macon Pharmacy
        patients and local healthcare providers. To safeguard your privacy, we
        instruct visitors not to submit sensitive medical details, dates of
        birth, Social Security numbers, or prescription numbers through general
        contact forms.
      </p>
      <p>
        Any contact details you provide when requesting a callback are used
        solely to return your call and assist with your pharmacy inquiry. We do
        not sell or rent patient contact information to third parties.
      </p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "32px", marginBottom: "10px" }}>
        Questions About Your Privacy Rights
      </h2>
      <p>
        If you have questions regarding our privacy practices or wish to obtain
        our complete HIPAA Notice of Privacy Practices, please call{" "}
        <a href={PHARMACY.phoneHref} className="mono">
          {PHARMACY.phoneDisplay}
        </a>{" "}
        or visit us at {PHARMACY.fullAddress}.
      </p>
    </InteriorShell>
  );
}
