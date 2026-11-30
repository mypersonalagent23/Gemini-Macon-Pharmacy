import type { Metadata } from "next";
import Link from "next/link";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Vijay Patel, RPh and learn what you can expect from Macon Pharmacy—serving Macon and Middle Georgia with personal care and savings.",
};

export default function AboutPage() {
  return (
    <InteriorShell
      title="About Macon Pharmacy"
      subtitle="Serving Macon and Middle Georgia with dependable prescription care, over-the-counter guidance, and genuine neighborhood service."
      breadcrumbLabel="About Us"
    >
      <h2 style={{ fontSize: "1.5rem", marginBottom: "12px" }}>
        What You Can Expect From Us
      </h2>
      <p>
        Macon Pharmacy is an independent community pharmacy located on Log Cabin
        Drive in Westside Macon. We believe filling a prescription should feel
        straightforward, respectful, and personal—never rushed or impersonal.
      </p>
      <p>
        Whether you carry prescription insurance or pay cash, our team takes the
        time to check for lower-cost options on both prescription and
        over-the-counter medications, keep your prescriptions ready on time, and
        make sure you understand every medication you take.
      </p>

      <div className="ruled-grid" style={{ marginTop: "28px" }}>
        <div className="ruled-item">
          <h3>Free Pickup &amp; Delivery</h3>
          <p>
            Fast local pickup and complimentary delivery so getting your
            medications never gets in the way of your week.
          </p>
        </div>
        <div className="ruled-item">
          <h3>Most Insurances Accepted</h3>
          <p>
            We accept Family PACT and most major health plans, and we verify
            your co-pay clearly before dispensing.
          </p>
        </div>
        <div className="ruled-item">
          <h3>Medication Plan D Review</h3>
          <p>
            Annual Medicare Part D reviews to help keep your out-of-pocket costs
            as low as possible.
          </p>
        </div>
        <div className="ruled-item">
          <h3>Locally Owned in Macon</h3>
          <p>
            Decisions are made right here by your pharmacist—not a distant
            corporate headquarters.
          </p>
        </div>
      </div>

      <section
        style={{
          marginTop: "40px",
          paddingTop: "36px",
          borderTop: "1px solid var(--hairline)",
        }}
      >
        <span className="section-label">Pharmacy Leadership</span>
        <h2 style={{ fontSize: "1.55rem", marginBottom: "18px" }}>
          {PHARMACY.pharmacistName}
        </h2>
        <div className="feature-split" style={{ gap: "32px" }}>
          <div
            className="photo-frame photo-frame--portrait"
            aria-label="Vijay Patel portrait placeholder"
          >
            <span className="photo-frame-label">Portrait Photo Slot</span>
            <div className="photo-frame-title">{PHARMACY.pharmacistName}</div>
            <p className="photo-frame-note">
              Place portrait at <code>public/images/vijay-patel.jpg</code>.
            </p>
          </div>
          <div>
            <p>
              Vijay Patel leads Macon Pharmacy with a focus on patient safety,
              clear communication, and dependable follow-through. Our team works
              hard to ensure your medications are available on time and to keep
              you informed about potential side effects and interactions.
            </p>
            <p>
              Give Macon Pharmacy an opportunity to earn your business and help
              save you time and money with our services.
            </p>
            <div style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/services" className="btn btn-blue btn-sm">
                View Our Services
              </Link>
              <Link href="/contact" className="btn btn-outline btn-sm">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </InteriorShell>
  );
}
