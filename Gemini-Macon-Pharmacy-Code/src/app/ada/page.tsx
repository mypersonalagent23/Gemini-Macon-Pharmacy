import type { Metadata } from "next";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "ADA Accessibility Compliance",
  description:
    "Macon Pharmacy's commitment to accessible digital and in-person pharmacy services (WCAG 2.1 AA).",
};

export default function AdaPage() {
  return (
    <InteriorShell
      title="ADA Accessibility Compliance"
      subtitle="Our commitment to ensuring Macon Pharmacy's website and services are accessible to every member of our community."
      breadcrumbLabel="ADA Compliance"
    >
      <p>
        Macon Pharmacy strives to make our website accessible to all patients,
        including older adults and individuals using screen readers, keyboard
        navigation, or magnification tools. We design our pages with legible
        typography, clear color contrast, semantic headings, and keyboard focus
        indicators aligned with WCAG 2.1 Level AA guidelines.
      </p>

      <h2 style={{ fontSize: "1.45rem", marginTop: "28px", marginBottom: "10px" }}>
        Need Assistance?
      </h2>
      <p>
        If you experience any difficulty accessing information on this website
        or need pharmacy materials in an alternative format, please call us
        directly at{" "}
        <a href={PHARMACY.phoneHref} className="mono">
          {PHARMACY.phoneDisplay}
        </a>{" "}
        (Monday–Friday, 8:00 AM – 6:00 PM) and our staff will gladly assist you
        personally.
      </p>
    </InteriorShell>
  );
}
