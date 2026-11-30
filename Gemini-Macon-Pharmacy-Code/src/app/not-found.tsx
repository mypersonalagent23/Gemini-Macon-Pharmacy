import Link from "next/link";
import { PHARMACY } from "@/lib/pharmacy";

export default function NotFound() {
  return (
    <section className="band band--white">
      <div className="container" style={{ maxWidth: "640px", textAlign: "center" }}>
        <span className="section-label">Page Not Found</span>
        <h1 style={{ fontSize: "2.2rem", marginBottom: "14px" }}>
          We couldn&apos;t find that page.
        </h1>
        <p style={{ marginBottom: "28px" }}>
          The link you followed may have moved. You can return to the Macon
          Pharmacy homepage or call us directly at{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>
          .
        </p>
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href="/" className="btn btn-primary">
            Return Home
          </Link>
          <Link href="/contact-us" className="btn btn-outline">
            Visit &amp; Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
